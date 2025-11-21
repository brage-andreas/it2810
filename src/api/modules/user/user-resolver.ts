import { SetSongFavoriteInputSchema, UserFilterInputSchema, UserInputSchema } from "./user-types.ts";
import { InternalServerError, NotFoundError, UnauthorizedError } from "../error.ts";
import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { StatisticsSchema } from "../../types/statistics.ts";
import { getPageSchema } from "../../types/pagination.ts";
import { UsernameSchema } from "../../types/id.ts";
import { getCookie } from "../../auth/index.ts";

export const User: Resolvers["User"] = {
  reviews: async (parent, _, ctx) => {
    const reviews = await ctx.loader.review.reviewsByUsername.load(parent.username);

    return reviews;
  },
};

export const Query: Resolvers["Query"] = {
  me: (_, __, ctx) => {
    if (!ctx.user) {
      return null;
    }

    return ctx.user;
  },

  statistics: async (_, input, ctx) => {
    const username = UsernameSchema.optional().parse(input.username);

    const calls = [
      // Global statistics
      ctx.service.song.countByUsername(),
      ctx.service.song.countFavoritedByUsername(),
      ctx.service.review.countByUsername(),
    ];

    if (username) {
      calls.push(
        // User-specific statistics
        ctx.service.song.countByUsername(username),
        ctx.service.song.countFavoritedByUsername(username),
        ctx.service.review.countByUsername(username)
      );
    }

    const [totalSongs, totalFavorited, totalReviews, userSongs, userFavorited, userReviews] = await Promise.all(calls);

    const global = StatisticsSchema.parse({
      favoriteCount: totalFavorited,
      reviewCount: totalReviews,
      songCount: totalSongs,
    });

    const user = username
      ? StatisticsSchema.parse({
          favoriteCount: userFavorited,
          reviewCount: userReviews,
          songCount: userSongs,
        })
      : undefined;

    return { global, user };
  },

  user: async (_, input, ctx) => {
    const username = UsernameSchema.parse(input.username);

    const user = await ctx.service.user.getByUsername(username);

    return user;
  },

  usernameExists: async (_, { username }, ctx) => {
    const parsedUsername = UsernameSchema.parse(username);

    const exists = await ctx.service.user.usernameExists(parsedUsername);

    return exists;
  },

  users: async (_, { after, first, input }, ctx) => {
    const filter = UserFilterInputSchema.parse(input);
    const page = getPageSchema(UsernameSchema).parse({ after, first });

    const searchTerm = filter.searchTerm?.trim();

    const users = await ctx.service.user.findMany(
      { ...filter, searchTerm },
      { after: page.after, first: page.first + 1 }
    );

    const endCursor = users.at(-1)?.username ?? null;
    const hasNextPage = users.length > page.first;

    return {
      nodes: users,
      pageInfo: {
        endCursor,
        hasNextPage,
      },
    };
  },
};

export const Mutation: Resolvers["Mutation"] = {
  login: async (_, { input }, ctx) => {
    if (!ctx.res) {
      throw new InternalServerError("Response object is not available in context.");
    }

    const password = input.password;
    const username = UsernameSchema.safeParse(input.username);

    if (!username.success) {
      throw new NotFoundError(`User(Username=${input.username}) not found`);
    }

    const { token, user } = await ctx.service.user.login(username.data, password);

    ctx.res.setHeader("Set-Cookie", getCookie(token));

    return user;
  },

  // eslint-disable-next-line @typescript-eslint/require-await
  logout: async (_, __, ctx) => {
    if (!ctx.user) {
      throw new UnauthorizedError("Unauthorized access for this request.");
    }

    if (!ctx.res) {
      throw new InternalServerError("Response object is not available in context.");
    }

    ctx.res.setHeader("Set-Cookie", getCookie("", 0));

    return true;
  },

  register: async (_, { input }, ctx) => {
    const { password, ...data } = UserInputSchema.parse(input);

    return await ctx.service.user.create(password, data);
  },

  setSongFavorite: async (_, { input }, ctx) => {
    if (!ctx.user) {
      throw new UnauthorizedError("Unauthorized access for this request.");
    }

    const { favorite, songId } = SetSongFavoriteInputSchema.parse(input);

    await ctx.service.user.setSongFavorite(ctx.user.username, songId, favorite);

    return true;
  },
};

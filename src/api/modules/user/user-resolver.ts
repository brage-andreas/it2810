import { SetSongFavoriteInputSchema, UserFilterInputSchema, UserInputSchema } from "./user-types.ts";
import { InternalServerError, NotFoundError, UnauthorizedError } from "../error.ts";
import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { getPageSchema } from "../../types/pagination.ts";
import { UsernameSchema } from "../../types/id.ts";
import { getCookie } from "../../auth/index.ts";

export const User: Resolvers["User"] = {
  reviews: async (parent, _, ctx) => {
    return await ctx.loader.review.reviewsByUsername.load(parent.username);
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

    const totalStatsCalls = [
      ctx.service.song.countByUsername(),
      ctx.service.song.countFavoritedByUsername(),
      ctx.service.review.countByUsername(),
    ];

    const userStatsCalls = username
      ? [
          ctx.service.song.countByUsername(username),
          ctx.service.song.countFavoritedByUsername(username),
          ctx.service.review.countByUsername(username),
        ]
      : [];

    const [totalSongs, totalFavorited, totalReviews, userSongs, userFavorited, userReviews] = await Promise.all([
      ...totalStatsCalls,
      ...userStatsCalls,
    ]);

    return {
      communityStats: {
        reviewsWritten: totalReviews,
        songsAdded: totalSongs,
        songsFavorited: totalFavorited,
      },
      userStats: username
        ? {
            reviewsWritten: userReviews,
            songsAdded: userSongs,
            songsFavorited: userFavorited,
          }
        : undefined,
    };
  },

  user: async (_, input, ctx) => {
    const username = UsernameSchema.parse(input.username);

    return await ctx.service.user.getByUsername(username);
  },

  usernameExists: async (_, { username }, ctx) => {
    const parsedUsername = UsernameSchema.parse(username);

    return await ctx.service.user.usernameExists(parsedUsername);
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

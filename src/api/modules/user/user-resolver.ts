import { serialize } from "cookie";
import { InternalServerError, NotFoundError, UnauthorizedError } from "../error.ts";
import { UserFilterInputSchema, UserInputSchema } from "./user-types.ts";
import { getPageSchema } from "../../../types/pagination.ts";
import { type Resolvers } from "../../../types/resolvers.ts";
import { UsernameSchema } from "../../types/id.ts";

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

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

    const cookie = serialize("access_token", token, {
      httpOnly: true,
      maxAge: ONE_DAY_IN_SECONDS,
      path: "/",
      sameSite: "lax",
    });

    ctx.res.setHeader("Set-Cookie", cookie);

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

    const cookie = serialize("access_token", "", {
      httpOnly: true,
      maxAge: 0,
      path: "/",
      sameSite: "lax",
    });

    ctx.res.setHeader("Set-Cookie", cookie);

    return true;
  },

  register: async (_, { input }, ctx) => {
    const { password, ...data } = UserInputSchema.parse(input);

    return await ctx.service.user.create(password, data);
  },
};

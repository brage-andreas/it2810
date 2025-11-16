import { ReviewFilterSchema, ReviewInputSchema } from "./review-types.ts";
import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { ReviewIdSchema, SongIdSchema } from "../../types/id.ts";
import { getPageSchema } from "../../types/pagination.ts";
import { UnauthorizedError } from "../error.ts";

export const Review: Resolvers["Review"] = {
  song: async (parent, _, ctx) => {
    return await ctx.service.song.getById(parent.songId);
  },

  user: async (parent, _, ctx) => {
    return await ctx.service.user.getByUsername(parent.username);
  },
};

export const Query: Resolvers["Query"] = {
  averageRating: async (_, input, ctx) => {
    const songId = SongIdSchema.parse(input.songId);

    return await ctx.loader.review.averageRatingBySongId.load(songId);
  },

  reviews: async (_, { after, first, input }, ctx) => {
    const filter = ReviewFilterSchema.parse(input);

    const page = getPageSchema(ReviewIdSchema).parse({ after, first });

    const data = await ctx.service.review.findMany(filter, { after: page.after, first: page.first + 1 });
    const reviews = data.slice(0, page.first);

    const endCursor = reviews.at(-1)?.id ?? null;
    const hasNextPage = data.length > page.first;

    return {
      nodes: reviews,
      pageInfo: {
        endCursor,
        hasNextPage,
      },
    };
  },
};

export const Mutation: Resolvers["Mutation"] = {
  createReview: async (_, { input }, ctx) => {
    if (!ctx.user) {
      throw new UnauthorizedError("Unauthorized access for this request.");
    }

    const { data, songId } = ReviewInputSchema.parse(input);

    return await ctx.service.review.create(songId, ctx.user.username, data);
  },
};

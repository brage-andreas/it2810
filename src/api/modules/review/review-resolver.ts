import { type Resolvers } from "../../../types/resolvers.ts";
import { ReviewInputSchema } from "./review-types.ts";
import { type Ctx } from "../core.ts";

export const Query: Resolvers["Query"] = {
  averageRating: async (_: unknown, { songId }: { songId: string }, ctx: Ctx) => {
    return await ctx.loader.review.averageRatingBySongId.load(songId);
  },

  reviews: async (_: unknown, { songId }: { songId: string }, ctx: Ctx) => {
    return await ctx.loader.review.reviewsBySongId.load(songId);
  },
};

export const Mutation: Resolvers["Mutation"] = {
  createReview: async (_, { input }, ctx) => {
    const { data, songId } = ReviewInputSchema.parse(input);

    return await ctx.service.review.create(songId, data);
  },
};

import { type Ctx } from "../core.ts";

export const Query = {
  averageRating: async (_: unknown, { songId }: { songId: string }, ctx: Ctx) => {
    return await ctx.service.review.averageRatingsBySongIds([songId]);
  },

  reviews: async (_: unknown, { songId }: { songId: string }, ctx: Ctx) => {
    return await ctx.service.review.findBySongIds([songId]);
  },
};

export const Mutation = {};

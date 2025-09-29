import { type Ctx } from "../core.ts";

export const Query = {
  averageRating: async (_: unknown, { songId }: { songId: string }, ctx: Ctx) => {
    return await ctx.service.review.averageRatingBySongId(songId);
  },

  reviews: async (_: unknown, { songId }: { songId: string }, ctx: Ctx) => {
    return await ctx.service.review.findBySongId(songId);
  },
};

export const Mutation = {};

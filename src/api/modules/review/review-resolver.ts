import { type Resolvers } from "../../../types/resolvers.ts";
import { ReviewInputSchema } from "./review-types.ts";
import { SongIdSchema } from "../song/song-types.ts";

export const Query: Resolvers["Query"] = {
  averageRating: async (_, input, ctx) => {
    const songId = SongIdSchema.parse(input.songId);

    return await ctx.loader.review.averageRatingBySongId.load(songId);
  },

  reviews: async (_, input, ctx) => {
    const songId = SongIdSchema.parse(input.songId);

    return await ctx.loader.review.reviewsBySongId.load(songId);
  },
};

export const Mutation: Resolvers["Mutation"] = {
  createReview: async (_, { input }, ctx) => {
    const { data, songId } = ReviewInputSchema.parse(input);

    return await ctx.service.review.create(songId, data);
  },
};

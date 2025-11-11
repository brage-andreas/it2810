import { type Resolvers } from "../../../types/resolvers.ts";
import { ReviewInputSchema } from "./review-types.ts";
import { SongIdSchema } from "../../types/id.ts";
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

  reviews: async (_, input, ctx) => {
    const songId = SongIdSchema.parse(input.songId);

    return await ctx.loader.review.reviewsBySongId.load(songId);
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

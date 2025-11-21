import { ReviewFilterSchema, ReviewInputSchema, ReviewUpdateInputSchema } from "./review-types.ts";
import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { ReviewIdSchema, SongIdSchema } from "../../types/id.ts";
import { NotFoundError, UnauthorizedError } from "../error.ts";
import { getPageSchema } from "../../types/pagination.ts";

export const Review: Resolvers["Review"] = {
  song: async (parent, _, ctx) => {
    const song = await ctx.service.song.getById(parent.songId);

    return song;
  },

  user: async (parent, _, ctx) => {
    const user = await ctx.service.user.getByUsername(parent.username);

    return user;
  },
};

export const Query: Resolvers["Query"] = {
  averageRating: async (_, input, ctx) => {
    const songId = SongIdSchema.parse(input.songId);

    const averageRating = await ctx.loader.review.averageRatingBySongId.load(songId);

    return averageRating;
  },

  myReview: async (_, { input }, ctx) => {
    if (!ctx.user) {
      throw new UnauthorizedError("Unauthorized access for this request.");
    }

    const songId = SongIdSchema.parse(input);

    const review = await ctx.service.review.findBySongIdAndUsername(songId, ctx.user.username);

    return review;
  },

  reviews: async (_, { after, first, input }, ctx) => {
    const filter = ReviewFilterSchema.parse(input);
    const page = getPageSchema(ReviewIdSchema).parse({ after, first });

    const data = await ctx.service.review.findMany(
      {
        excludeUsernames: filter.excludeUsernames,
        songId: filter.songId,
        username: filter.username,
      },
      // We fetch one extra to determine if there's a next page
      { after: page.after, first: page.first + 1 }
    );

    // We slice off the extra item before returning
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

    const review = await ctx.service.review.create(songId, ctx.user.username, data);

    return review;
  },

  updateReview: async (_, { input }, ctx) => {
    if (!ctx.user) {
      throw new UnauthorizedError("Unauthorized access for this request.");
    }

    const { data, reviewId } = ReviewUpdateInputSchema.parse(input);

    const review = await ctx.service.review.findById(reviewId);

    if (!review) {
      throw new NotFoundError(`Review(ID=${reviewId}) not found.`);
    }

    if (review.username !== ctx.user.username) {
      throw new UnauthorizedError("You can only update your own reviews.");
    }

    const updatedReview = await ctx.service.review.update(reviewId, data);

    return updatedReview;
  },
};

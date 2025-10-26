import { type PrismaClient } from "@prisma/client";
import { type Review, type ReviewId, ReviewSchema, type ReviewWrite } from "./review-types.ts";
import { type SongId } from "../song/song-types.ts";

export interface ReviewRepository {
  averageRatingBySongId: (songId: SongId) => Promise<null | number>;
  create: (songId: SongId, data: ReviewWrite) => Promise<Review>;
  delete: (reviewId: ReviewId) => Promise<null | Review>;
  findBySongId: (songId: SongId) => Promise<Array<Review>>;
}

export const getReviewRepository = (prisma: PrismaClient): ReviewRepository => {
  return {
    averageRatingBySongId: async (songId) => {
      const result = await prisma.review.aggregate({
        _avg: {
          rating: true,
        },
        where: {
          songId,
        },
      });

      return result._avg.rating ?? null;
    },

    create: async (songId, data) => {
      const review = await prisma.review.create({
        data: {
          rating: data.rating,
          songId,
          text: data.text,
        },
      });

      return ReviewSchema.parse(review);
    },

    delete: async (id) => {
      const review = await prisma.review.delete({
        where: {
          id,
        },
      });

      return ReviewSchema.parse(review);
    },

    findBySongId: async (songId) => {
      const reviews = await prisma.review.findMany({
        where: {
          songId,
        },
      });

      return ReviewSchema.array().parse(reviews);
    },
  };
};

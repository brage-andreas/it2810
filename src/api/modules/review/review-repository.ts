import { type PrismaClient } from "@prisma/client";
import { type DbReview, DbReviewSchema, type DbReviewWrite, type ReviewId } from "./review-types.ts";
import { type SongId } from "../song/song-types.ts";

export interface ReviewRepository {
  averageRatingBySongId: (songId: SongId) => Promise<null | number>;
  create: (songId: SongId, data: DbReviewWrite) => Promise<DbReview>;
  delete: (id: ReviewId) => Promise<DbReview | null>;
  findBySongId: (songId: SongId) => Promise<Array<DbReview>>;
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

      return DbReviewSchema.parse(review);
    },

    delete: async (id) => {
      const review = await prisma.review.delete({
        where: {
          id,
        },
      });

      return DbReviewSchema.parse(review);
    },

    findBySongId: async (songId) => {
      const reviews = await prisma.review.findMany({
        where: {
          songId,
        },
      });

      return DbReviewSchema.array().parse(reviews);
    },
  };
};

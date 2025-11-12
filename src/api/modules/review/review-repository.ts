import { type PrismaClient } from "@prisma/client";
import { type Review, ReviewSchema, type ReviewWrite } from "./review-types.ts";
import { type ReviewId, type SongId, type Username } from "../../types/id.ts";

export interface ReviewRepository {
  averageRatingBySongId: (songId: SongId) => Promise<null | number>;
  create: (songId: SongId, username: Username, data: ReviewWrite, createdAt?: Date) => Promise<Review>;
  delete: (reviewId: ReviewId) => Promise<null | Review>;
  findBySongId: (songId: SongId) => Promise<Array<Review>>;
  findByUsername: (username: Username) => Promise<Array<Review>>;
  update: (reviewId: ReviewId, data: ReviewWrite) => Promise<Review>;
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

    create: async (songId, username, data, createdAt) => {
      const review = await prisma.review.create({
        data: {
          createdAt,
          rating: data.rating,
          songId,
          text: data.text,
          username,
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
        orderBy: {
          createdAt: "desc",
        },
        where: {
          songId,
        },
      });

      return ReviewSchema.array().parse(reviews);
    },

    findByUsername: async (username) => {
      const reviews = await prisma.review.findMany({
        orderBy: {
          createdAt: "desc",
        },
        where: {
          username,
        },
      });

      return ReviewSchema.array().parse(reviews);
    },

    update: async (id, data) => {
      const review = await prisma.review.update({
        data: {
          rating: data.rating,
          text: data.text,
        },
        where: {
          id,
        },
      });

      return ReviewSchema.parse(review);
    },
  };
};

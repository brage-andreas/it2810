import { type Prisma, type PrismaClient } from "@prisma/client";
import { type Review, type ReviewFilter, type ReviewPage, ReviewSchema, type ReviewWrite } from "./review-types.ts";
import { type ReviewId, type SongId, SongIdSchema, type Username } from "../../types/id.ts";

export interface ReviewRepository {
  averageRatingBySongId: (songId: SongId) => Promise<null | number>;
  countByUsername: (username?: Username) => Promise<number>;
  countsBySongIds: (songIds: Readonly<Array<SongId>>) => Promise<Map<SongId, number>>;
  /** This createdAt is featured here to allow for fixture creation with specific timestamps. It should normally be omitted. */
  create: (songId: SongId, username: Username, data: ReviewWrite, createdAt?: Date) => Promise<Review>;
  createMany: (
    input: Array<{ createdAt?: Date; data: ReviewWrite; songId: SongId; username: Username }>
  ) => Promise<void>;
  delete: (reviewId: ReviewId) => Promise<null | Review>;
  findById: (id: ReviewId) => Promise<null | Review>;
  findBySongId: (songId: SongId) => Promise<Array<Review>>;
  findBySongIdAndUsername: (songId: SongId, username: Username) => Promise<null | Review>;
  findByUsername: (username: Username) => Promise<Array<Review>>;
  findMany: (filter: ReviewFilter, page: ReviewPage) => Promise<Array<Review>>;
  update: (reviewId: ReviewId, data: Partial<ReviewWrite>) => Promise<Review>;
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

    countByUsername: async (username) => {
      const count = await prisma.review.count({
        where: {
          username,
        },
      });

      return count;
    },

    countsBySongIds: async (songIds) => {
      const mutableSongIds = [...songIds];
      const result = new Map<SongId, number>();

      const reviews = await prisma.review.groupBy({
        _count: {
          songId: true,
        },
        by: ["songId"],
        where: {
          songId: {
            in: mutableSongIds,
          },
        },
      });

      for (const review of reviews) {
        const songId = SongIdSchema.parse(review.songId);

        result.set(songId, review._count.songId);
      }

      return result;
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

    createMany: async (input) => {
      const createData: Array<Prisma.ReviewCreateManyInput> = input.map((review) => {
        return {
          createdAt: review.createdAt,
          rating: review.data.rating,
          songId: review.songId,
          text: review.data.text,
          username: review.username,
        };
      });

      await prisma.review.createMany({
        data: createData,
        skipDuplicates: true,
      });
    },

    delete: async (id) => {
      const review = await prisma.review.delete({
        where: {
          id,
        },
      });

      return ReviewSchema.parse(review);
    },

    findById: async (id) => {
      const review = await prisma.review.findUnique({
        where: {
          id,
        },
      });

      return ReviewSchema.nullable().parse(review);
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

    findBySongIdAndUsername: async (songId, username) => {
      const review = await prisma.review.findFirst({
        where: {
          songId,
          username,
        },
      });

      return ReviewSchema.nullable().parse(review);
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

    findMany: async (filter, page) => {
      const cursor = page.after ? { id: page.after } : undefined;
      const skip = page.after ? 1 : 0;

      let username: Prisma.ReviewWhereInput["username"] | undefined = undefined;

      if (filter.username || filter.excludeUsernames) {
        username = {
          equals: filter.username,
          notIn: filter.excludeUsernames,
        };
      }

      let songId: Prisma.ReviewWhereInput["songId"] | undefined = undefined;

      if (filter.songId) {
        songId = {
          equals: filter.songId,
        };
      }

      const reviews = await prisma.review.findMany({
        cursor,
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: page.first,
        where: {
          songId,
          username,
        },
      });

      return ReviewSchema.array().parse(reviews);
    },

    update: async (id, data) => {
      const review = await prisma.review.update({
        data,
        where: {
          id,
        },
      });

      return ReviewSchema.parse(review);
    },
  };
};

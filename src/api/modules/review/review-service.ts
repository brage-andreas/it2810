import { type Review, type ReviewFilter, type ReviewPage, type ReviewWrite } from "./review-types.ts";
import { type ReviewId, type SongId, type Username } from "../../types/id.ts";
import { type SongRepository } from "../song/song-repository.ts";
import { type UserRepository } from "../user/user-repository.ts";
import { type ReviewRepository } from "./review-repository.ts";
import { NotFoundError } from "../error.ts";

export interface ReviewService {
  averageRatingBySongId: (songId: SongId) => Promise<null | number>;
  averageRatingsBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, null | number>>;
  countByUsername: (username?: Username) => Promise<number>;
  countsBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, number>>;
  create: (songId: SongId, username: Username, data: ReviewWrite, createdAt?: Date) => Promise<Review>;
  findById: (id: ReviewId) => Promise<null | Review>;
  findBySongId: (songId: SongId) => Promise<Array<Review>>;
  findBySongIdAndUsername: (songId: SongId, username: Username) => Promise<null | Review>;
  findBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, Array<Review>>>;
  findByUsernames: (usernames: Array<Username>) => Promise<Map<Username, Array<Review>>>;
  findMany: (filter: ReviewFilter, page: ReviewPage) => Promise<Array<Review>>;
  update: (reviewId: ReviewId, data: Partial<ReviewWrite>) => Promise<Review>;
}

export const getReviewService = (
  reviewRepository: ReviewRepository,
  songRepository: SongRepository,
  userRepository: UserRepository
): ReviewService => {
  return {
    averageRatingBySongId: async (songId) => {
      const song = await songRepository.findById(songId);

      if (!song) {
        throw new NotFoundError(`Song(ID=${songId}) not found`);
      }

      return await reviewRepository.averageRatingBySongId(songId);
    },

    averageRatingsBySongIds: async (songIds) => {
      // A better approach would be to bulk this in the repository layer.
      // But for simplicity, we'll do it here. This works just fine for 99 % of applications.
      const calls = songIds.map(async (id) => {
        const averageRating = await reviewRepository.averageRatingBySongId(id);

        return [id, averageRating] as const;
      });

      const entries = await Promise.all(calls);

      return new Map(entries);
    },

    countByUsername: async (username) => {
      return await reviewRepository.countByUsername(username);
    },

    countsBySongIds: async (songIds) => {
      return await reviewRepository.countsBySongIds(songIds);
    },

    create: async (songId, username, data, createdAt) => {
      const song = await songRepository.findById(songId);

      if (!song) {
        throw new NotFoundError(`Song(ID=${songId}) not found`);
      }

      const user = await userRepository.findByUsername(username);

      if (!user) {
        throw new NotFoundError(`User(Username=${username}) not found`);
      }

      return await reviewRepository.create(songId, username, data, createdAt);
    },

    findById: async (id) => {
      return await reviewRepository.findById(id);
    },

    findBySongId: async (songId) => {
      const song = await songRepository.findById(songId);

      if (!song) {
        throw new NotFoundError(`Song(ID=${songId}) not found`);
      }

      return await reviewRepository.findBySongId(songId);
    },

    findBySongIdAndUsername: async (songId, username) => {
      return await reviewRepository.findBySongIdAndUsername(songId, username);
    },

    findBySongIds: async (songIds) => {
      // Same here as the comment above regarding bulk fetching.
      const calls = songIds.map(async (id) => {
        const reviews = await reviewRepository.findBySongId(id);

        return [id, reviews] as const;
      });

      const entries = await Promise.all(calls);

      return new Map(entries);
    },

    findByUsernames: async (usernames) => {
      // Same here as the comment above regarding bulk fetching.
      const calls = usernames.map(async (username) => {
        const reviews = await reviewRepository.findByUsername(username);

        return [username, reviews] as const;
      });

      const entries = await Promise.all(calls);

      return new Map(entries);
    },

    findMany: async (username, page) => {
      return await reviewRepository.findMany(username, page);
    },

    update: async (reviewId, data) => {
      const review = await reviewRepository.findById(reviewId);

      if (!review) {
        throw new NotFoundError(`Review(ID=${reviewId}) not found`);
      }

      return await reviewRepository.update(reviewId, data);
    },
  };
};

import { type DbReview, type DbReviewWrite } from "./review-types.ts";
import { type ReviewRepository } from "./review-repository.ts";
import { type SongId } from "../song/song-types.ts";

export interface ReviewService {
  averageRatingBySongId: (songId: SongId) => Promise<null | number>;
  averageRatingsBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, null | number>>;
  create: (songId: SongId, data: DbReviewWrite) => Promise<DbReview>;
  findBySongId: (songId: SongId) => Promise<Array<DbReview>>;
  findBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, Array<DbReview>>>;
}

export const getReviewService = (reviewRepository: ReviewRepository): ReviewService => {
  return {
    averageRatingBySongId: async (songId) => {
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

    create: async (songId, data) => {
      return await reviewRepository.create(songId, data);
    },

    findBySongId: async (songId) => {
      return await reviewRepository.findBySongId(songId);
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
  };
};

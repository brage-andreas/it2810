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
      const result = new Map<SongId, null | number>();

      for (const songId of songIds) {
        result.set(songId, await reviewRepository.averageRatingBySongId(songId));
      }

      return result;
    },

    create: async (songId, data) => {
      return await reviewRepository.create(songId, data);
    },

    findBySongId: async (songId) => {
      return await reviewRepository.findBySongId(songId);
    },

    findBySongIds: async (songIds) => {
      const result = new Map<SongId, Array<DbReview>>();

      for (const songId of songIds) {
        const reviews = await reviewRepository.findBySongId(songId);

        result.set(songId, reviews);
      }

      return result;
    },
  };
};

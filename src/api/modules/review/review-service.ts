import { type ReviewRepository } from "./review-repository.ts";
import { type SongId } from "../song/song-types.ts";
import { type DbReview } from "./review-types.ts";

export interface ReviewService {
  averageRatingsBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, null | number>>;
  findBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, Array<DbReview>>>;
}

export const getReviewService = (reviewRepository: ReviewRepository): ReviewService => {
  return {
    averageRatingsBySongIds: async (songIds) => {
      const result = new Map<SongId, null | number>();

      for (const songId of songIds) {
        result.set(songId, await reviewRepository.averageRatingBySongId(songId));
      }

      return result;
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

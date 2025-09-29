import { type SongId } from "../song/song-types.ts";
import { type DbReview } from "./review-types.ts";

export interface ReviewService {
  averageRatingBySongId: (songId: SongId) => Promise<number>;
  findBySongId: (songId: SongId) => Promise<Array<DbReview>>;
}

export const getReviewService = (): ReviewService => {
  return {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    averageRatingBySongId: async (songId) => {
      // Mock implementation
      return await Promise.resolve(3.5);
    },

    findBySongId: async (songId) => {
      // Mock implementation
      return await Promise.resolve([
        {
          id: crypto.randomUUID(),
          rating: 5,
          songId,
          text: "Great song!",
        },
      ]);
    },
  };
};

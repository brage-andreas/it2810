import { type SongId } from "../song/song-types.ts";
import { type DbReview } from "./review-types.ts";

export interface ReviewService {
  averageRatingsBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, null | number>>;
  findBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, Array<DbReview>>>;
}

export const getReviewService = (): ReviewService => {
  return {
    // eslint-disable-next-line @typescript-eslint/require-await
    averageRatingsBySongIds: async (songIds) => {
      // Mock implementation
      const res = new Map<SongId, number>();

      for (const songId of songIds) {
        res.set(songId, 3.5);
      }

      return res;
    },

    // eslint-disable-next-line @typescript-eslint/require-await
    findBySongIds: async (songIds) => {
      // Mock implementation
      const res = new Map<SongId, Array<DbReview>>();

      for (const songId of songIds) {
        res.set(songId, [
          {
            id: crypto.randomUUID(),
            rating: 5,
            songId,
            text: "Great song!",
          },
        ]);
      }

      return res;
    },
  };
};

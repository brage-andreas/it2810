import DataLoader from "dataloader";
import { type ReviewService } from "./review-service.ts";
import { type SongId } from "../song/song-types.ts";
import { type DbReview } from "./review-types.ts";

export interface ReviewLoader {
  averageRatingBySongId: DataLoader<SongId, number>;
  reviewsBySongId: DataLoader<SongId, Array<DbReview>>;
}

export function getReviewLoader(reviewService: ReviewService): ReviewLoader {
  return {
    averageRatingBySongId: new DataLoader(async (songIds) => {
      const rows = await Promise.all(
        songIds.map(async (id) => {
          return reviewService.averageRatingBySongId(id);
        })
      );

      return rows;
    }),

    reviewsBySongId: new DataLoader(async (songIds) => {
      const rows = await Promise.all(
        songIds.map(async (id) => {
          return reviewService.findBySongId(id);
        })
      );

      return rows;
    }),
  };
}

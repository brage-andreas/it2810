import DataLoader from "dataloader";
import { type ReviewService } from "./review-service.ts";
import { type SongId } from "../song/song-types.ts";
import { type DbReview } from "./review-types.ts";

export interface ReviewLoader {
  averageRatingBySongId: DataLoader<SongId, null | number>;
  reviewsBySongId: DataLoader<SongId, Array<DbReview>>;
}

export function getReviewLoader(reviewService: ReviewService): ReviewLoader {
  return {
    averageRatingBySongId: new DataLoader(async (songIds) => {
      const map = await reviewService.averageRatingsBySongIds(songIds as Array<SongId>);
      const res = songIds.map((id) => {
        return map.get(id) ?? null;
      });

      return res;
    }),

    reviewsBySongId: new DataLoader(async (songIds) => {
      const map = await reviewService.findBySongIds(songIds as Array<SongId>);
      const res = songIds.map((id) => {
        return map.get(id) ?? [];
      });

      return res;
    }),
  };
}

import DataLoader from "dataloader";
import { type SongId, type Username } from "../../types/id.ts";
import { type ReviewService } from "./review-service.ts";
import { type Review } from "./review-types.ts";

export interface ReviewLoader {
  averageRatingBySongId: DataLoader<SongId, null | number>;
  reviewCountBySongId: DataLoader<SongId, number>;
  reviewsBySongId: DataLoader<SongId, Array<Review>>;
  reviewsByUsername: DataLoader<Username, Array<Review>>;
}

export function getReviewLoader(reviewService: ReviewService): ReviewLoader {
  return {
    averageRatingBySongId: new DataLoader(async (songIds) => {
      const map = await reviewService.averageRatingsBySongIds(songIds);

      const reviews = songIds.map((id) => {
        return map.get(id) ?? null;
      });

      return reviews;
    }),

    reviewCountBySongId: new DataLoader(async (songIds) => {
      const map = await reviewService.countsBySongIds(songIds);

      const counts = songIds.map((id) => {
        return map.get(id) ?? 0;
      });

      return counts;
    }),

    reviewsBySongId: new DataLoader(async (songIds) => {
      const map = await reviewService.findBySongIds(songIds);

      const reviews = songIds.map((id) => {
        return map.get(id) ?? [];
      });

      return reviews;
    }),

    reviewsByUsername: new DataLoader(async (usernames) => {
      const map = await reviewService.findByUsernames(usernames);

      const reviews = usernames.map((username) => {
        return map.get(username) ?? [];
      });

      return reviews;
    }),
  };
}

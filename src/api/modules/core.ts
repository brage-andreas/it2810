import { getReviewService } from "./review/review-service.ts";
import { getReviewLoader } from "./review/review-loader.ts";
import { getSongService } from "./song/song-service.ts";

export const createContext = () => {
  const songService = getSongService();
  const reviewService = getReviewService();

  const service = {
    review: reviewService,
    song: songService,
  };

  const loader = {
    review: getReviewLoader(reviewService),
  };

  return {
    loader,
    service,
  };
};

export type Ctx = ReturnType<typeof createContext>;

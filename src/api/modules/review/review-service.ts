import { type Review, type ReviewWrite } from "./review-types.ts";
import { type SongRepository } from "../song/song-repository.ts";
import { type ReviewRepository } from "./review-repository.ts";
import { type SongId } from "../song/song-types.ts";
import { NotFoundError } from "../error.ts";

export interface ReviewService {
  averageRatingBySongId: (songId: SongId) => Promise<null | number>;
  averageRatingsBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, null | number>>;
  create: (songId: SongId, data: ReviewWrite) => Promise<Review>;
  findBySongId: (songId: SongId) => Promise<Array<Review>>;
  findBySongIds: (songIds: Array<SongId>) => Promise<Map<SongId, Array<Review>>>;
}

export const getReviewService = (reviewRepository: ReviewRepository, songRepository: SongRepository): ReviewService => {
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

    create: async (songId, data) => {
      const song = await songRepository.findById(songId);

      if (!song) {
        throw new NotFoundError(`Song(ID=${songId}) not found`);
      }

      return await reviewRepository.create(songId, data);
    },

    findBySongId: async (songId) => {
      const song = await songRepository.findById(songId);

      if (!song) {
        throw new NotFoundError(`Song(ID=${songId}) not found`);
      }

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

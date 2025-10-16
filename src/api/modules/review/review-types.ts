import z from "zod";
import { DbSongSchema } from "../song/song-types.ts";

export const DbReviewSchema = z.object({
  id: z.uuid(),
  rating: z.number().min(1).max(5),
  songId: DbSongSchema.shape.id,
  text: z.string().max(1000).nullable(),
});

export const DbReviewWriteSchema = DbReviewSchema.pick({
  rating: true,
  text: true,
});

// For validating GraphQL input
export const ReviewInputSchema = z.object({
  data: DbReviewWriteSchema,
  songId: DbReviewSchema.shape.songId,
});

export type DbReview = z.infer<typeof DbReviewSchema>;
export type DbReviewWrite = z.infer<typeof DbReviewWriteSchema>;
export type ReviewId = DbReview["id"];

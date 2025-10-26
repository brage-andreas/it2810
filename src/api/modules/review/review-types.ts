import z from "zod";
import { SongIdSchema } from "../song/song-types.ts";

export const ReviewIdSchema = z.uuid().brand<"ReviewId">();

export const ReviewSchema = z.object({
  id: ReviewIdSchema,
  rating: z.int().min(1).max(5),
  songId: SongIdSchema,
  text: z.string().trim().max(1000).nullable(),
});

export const ReviewWriteSchema = ReviewSchema.pick({
  rating: true,
  text: true,
});

export const ReviewInputSchema = z.object({
  data: ReviewWriteSchema,
  songId: ReviewSchema.shape.songId,
});

export type Review = z.infer<typeof ReviewSchema>;
export type ReviewId = z.infer<typeof ReviewIdSchema>;
export type ReviewWrite = z.infer<typeof ReviewWriteSchema>;

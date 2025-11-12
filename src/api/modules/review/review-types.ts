import z from "zod";
import { ReviewIdSchema, SongIdSchema, UsernameSchema } from "../../types/id.ts";
import { IsoDateTime } from "../../types/iso-datetime.ts";

export const ReviewSchema = z.object({
  createdAt: IsoDateTime,
  id: ReviewIdSchema,
  rating: z.int().min(1).max(5),
  songId: SongIdSchema,
  text: z.string().trim().max(1000).nullable(),
  username: UsernameSchema,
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
export type ReviewWrite = z.infer<typeof ReviewWriteSchema>;

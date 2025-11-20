import z from "zod";
import { ReviewIdSchema, SongIdSchema, UsernameSchema } from "../../types/id.ts";
import { IsoDateTime } from "../../types/iso-datetime.ts";
import { getPageSchema } from "../../types/pagination.ts";

export const ReviewPageSchema = getPageSchema(ReviewIdSchema);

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

export const ReviewFilterSchema = z.object({
  excludeUsernames: z.array(UsernameSchema).optional(),
  songId: SongIdSchema.optional(),
  username: UsernameSchema.optional(),
});

export const ReviewInputSchema = z.object({
  data: ReviewWriteSchema,
  songId: ReviewSchema.shape.songId,
});

export const ReviewUpdateInputSchema = z.object({
  data: ReviewWriteSchema.partial(),
  reviewId: ReviewIdSchema,
});

export type Review = z.infer<typeof ReviewSchema>;
export type ReviewFilter = z.infer<typeof ReviewFilterSchema>;
export type ReviewPage = z.infer<typeof ReviewPageSchema>;
export type ReviewUpdateInput = z.infer<typeof ReviewUpdateInputSchema>;
export type ReviewWrite = z.infer<typeof ReviewWriteSchema>;

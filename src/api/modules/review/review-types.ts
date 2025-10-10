import z from "zod";

export const DbReviewSchema = z.object({
  id: z.uuid(),
  rating: z.number().min(1).max(5),
  songId: z.uuid(),
  text: z.string().max(1000).nullable(),
});

export const DbReviewWriteSchema = DbReviewSchema.pick({
  rating: true,
  text: true,
});

export type DbReview = z.infer<typeof DbReviewSchema>;
export type DbReviewWrite = z.infer<typeof DbReviewWriteSchema>;
export type ReviewId = DbReview["id"];

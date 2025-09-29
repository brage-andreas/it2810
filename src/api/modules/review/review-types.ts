import z from "zod";

export const DbReviewSchema = z.object({
  id: z.uuid(),
  rating: z.number().min(1).max(5),
  songId: z.uuid(),
  text: z.string().max(1000).optional(),
});

export type DbReview = z.infer<typeof DbReviewSchema>;
export type ReviewId = DbReview["id"];

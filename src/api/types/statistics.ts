import z from "zod";

export const StatisticsSchema = z.object({
  favoriteCount: z.number().int().nonnegative(),
  reviewCount: z.number().int().nonnegative(),
  songCount: z.number().int().nonnegative(),
});

export type Statistics = z.infer<typeof StatisticsSchema>;

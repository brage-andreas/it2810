import z from "zod";
import { getPageSchema } from "../../../types/pagination.ts";

export const ArtistIdSchema = z.string().brand<"ArtistId">();

export const ArtistSchema = z.object({
  id: ArtistIdSchema,
  imageUrl: z.url(),
  name: z.string().min(1).max(255),
});

export const ArtistFilterSchema = z.object({
  searchTerm: z.string().optional(),
});

const ArtistPageSchema = getPageSchema(ArtistIdSchema);
export const ArtistFilterInputSchema = ArtistPageSchema.extend(ArtistFilterSchema.shape)
  .optional()
  .default({
    ...ArtistPageSchema.parse({}),
    ...ArtistFilterSchema.parse({}),
  });

export type Artist = z.infer<typeof ArtistSchema>;
export type ArtistFilter = z.infer<typeof ArtistFilterSchema>;
export type ArtistId = z.infer<typeof ArtistIdSchema>;

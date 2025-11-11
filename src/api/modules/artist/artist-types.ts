import z from "zod";
import { getPageSchema } from "../../../types/pagination.ts";
import { ArtistIdSchema } from "../../types/id.ts";

export const ArtistPageSchema = getPageSchema(ArtistIdSchema);

export const ArtistSchema = z.object({
  id: ArtistIdSchema,
  imageUrl: z.url(),
  name: z.string().min(1).max(255),
});

export const ArtistFilterSchema = z.object({
  searchTerm: z.string().optional(),
});

export const ArtistFilterInputSchema = ArtistPageSchema.extend(ArtistFilterSchema.shape)
  .optional()
  .default({
    ...ArtistPageSchema.parse({}),
    ...ArtistFilterSchema.parse({}),
  });

export type Artist = z.infer<typeof ArtistSchema>;
export type ArtistFilter = z.infer<typeof ArtistFilterSchema>;
export type ArtistPage = z.infer<typeof ArtistPageSchema>;

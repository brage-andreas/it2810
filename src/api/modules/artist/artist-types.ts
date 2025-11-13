import z from "zod";
import { getPageSchema } from "../../../types/pagination.ts";
import { IsoDateTime } from "../../types/iso-datetime.ts";
import { ArtistIdSchema } from "../../types/id.ts";

export const ArtistPageSchema = getPageSchema(ArtistIdSchema);

export const ArtistSchema = z.object({
  createdAt: IsoDateTime,
  genres: z.array(z.string()),
  id: ArtistIdSchema,
  imageUrl: z.url(),
  name: z.string().min(1).max(255),
  popularity: z.int().min(0).max(100),
});

export const ArtistWriteSchema = ArtistSchema.pick({
  genres: true,
  id: true,
  imageUrl: true,
  name: true,
  popularity: true,
});

export const ArtistFilterSchema = z.object({
  orderBy: z.enum(["name", "popularity"]).optional(),
  orderDirection: z.enum(["asc", "desc"]).optional(),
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
export type ArtistWrite = z.infer<typeof ArtistWriteSchema>;

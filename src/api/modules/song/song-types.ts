import z from "zod";
import { ArtistIdSchema, SongIdSchema } from "../../types/id.ts";
import { getPageSchema } from "../../../types/pagination.ts";
import { IsoDateTime } from "../../types/iso-datetime.ts";
import { ArtistSchema } from "../artist/artist-types.ts";

export const SongPageSchema = getPageSchema(SongIdSchema);

export const SongSchema = z.object({
  artists: ArtistSchema.array(),
  audioPreviewUrl: z.url().nullable(),
  date: IsoDateTime,
  embedUrl: z.url(),
  id: SongIdSchema,
  thumbnailUrl: z.url(),
  title: z.string().min(1).max(255),
});

export const SongWriteSchema = SongSchema.pick({
  audioPreviewUrl: true,
  date: true,
  embedUrl: true,
  thumbnailUrl: true,
  title: true,
});

export const SongFilterSchema = z.object({
  artistIds: ArtistIdSchema.array().optional(),
  orderBy: z.enum(["date", "reviewCount"]).optional(),
  orderDirection: z.enum(["asc", "desc"]).optional(),
  searchTerm: z.string().optional(),
  songIds: SongIdSchema.array().optional(),
});

export const SongInputSchema = z.object({
  artists: SongSchema.shape.artists,
  data: SongWriteSchema,
  id: SongIdSchema,
});

export const SongFilterInputSchema = SongPageSchema.extend(SongFilterSchema.shape)
  .optional()
  .default({
    ...SongPageSchema.parse({}),
    ...SongFilterSchema.parse({}),
  });

export type Song = z.infer<typeof SongSchema>;
export type SongFilter = z.infer<typeof SongFilterSchema>;
export type SongPage = z.infer<typeof SongPageSchema>;
export type SongWrite = z.infer<typeof SongWriteSchema>;

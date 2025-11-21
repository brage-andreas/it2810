import z from "zod";
import { ArtistIdSchema, SongIdSchema, UsernameSchema } from "../../types/id.ts";
import { ArtistSchema, ArtistWriteSchema } from "../artist/artist-types.ts";
import { IsoDateTime } from "../../types/iso-datetime.ts";
import { getPageSchema } from "../../types/pagination.ts";

export const SongPageSchema = getPageSchema(SongIdSchema);

export const SongSchema = z.object({
  artists: ArtistSchema.array(),
  createdAt: IsoDateTime,
  createdBy: UsernameSchema,
  id: SongIdSchema,
  imageUrl: z.url(),
  popularity: z.int().min(0).max(100),
  previewUrl: z.url().nullable(),
  releasedAt: IsoDateTime,
  title: z.string().min(1).max(255),
});

export const SongPreviewSchema = SongSchema.omit({
  createdBy: true,
});

export const SongWriteSchema = SongSchema.pick({
  createdBy: true,
  imageUrl: true,
  popularity: true,
  previewUrl: true,
  releasedAt: true,
  title: true,
});

export const SongFilterSchema = z.object({
  artistIds: ArtistIdSchema.array().optional(),
  createdBy: UsernameSchema.optional(),
  favoriteUsernames: UsernameSchema.array().optional(),
  orderBy: z.enum(["releasedAt", "reviewCount", "createdAt", "popularity"]).optional(),
  orderDirection: z.enum(["asc", "desc"]).optional(),
  searchTerm: z.string().optional(),
  songIds: SongIdSchema.array().optional(),
});

export const SongInputSchema = z.object({
  artists: ArtistWriteSchema.array(),
  data: SongWriteSchema.omit({ createdBy: true }),
  id: SongIdSchema,
});

export const SongFilterInputSchema = SongPageSchema.extend(SongFilterSchema.omit({ favoriteUsernames: true }).shape)
  .extend({ isFavorite: z.boolean().optional() })
  .default({
    isFavorite: false,
    ...SongPageSchema.parse({}),
    ...SongFilterSchema.omit({ favoriteUsernames: true }).parse({}),
  });

export type Song = z.infer<typeof SongSchema>;
export type SongFilter = z.infer<typeof SongFilterSchema>;
export type SongPage = z.infer<typeof SongPageSchema>;
export type SongPreview = z.infer<typeof SongPreviewSchema>;
export type SongWrite = z.infer<typeof SongWriteSchema>;

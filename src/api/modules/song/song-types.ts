import z from "zod";
import { getPageSchema } from "../../../types/pagination.ts";

export const ArtistIdSchema = z.string().brand<"ArtistId">();

export const SongIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9]{22}$/)
  .length(22)
  .brand<"SongId">();

export const ArtistSchema = z.object({
  id: ArtistIdSchema,
  name: z.string().min(1).max(255),
});

export const SongSchema = z.object({
  artists: ArtistSchema.array(),
  audioPreviewUrl: z.url().nullable(),
  date: z.iso.datetime(),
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
  searchTerm: z.string().optional(),
});

export const SongInputSchema = z.object({
  artists: SongSchema.shape.artists,
  data: SongWriteSchema,
  id: SongIdSchema,
});

const SongPageSchema = getPageSchema(SongIdSchema);
export const SongFilterInputSchema = SongPageSchema.extend(SongFilterSchema.shape)
  .optional()
  .default({
    ...SongPageSchema.parse({}),
    ...SongFilterSchema.parse({}),
  });

export type Artist = z.infer<typeof ArtistSchema>;
export type Song = z.infer<typeof SongSchema>;
export type SongFilter = z.infer<typeof SongFilterSchema>;
export type SongId = z.infer<typeof SongIdSchema>;
export type SongWrite = z.infer<typeof SongWriteSchema>;

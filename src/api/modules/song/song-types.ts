import z from "zod";

export const DbArtistSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(255),
});

export type DbArtist = z.infer<typeof DbArtistSchema>;

export const DbSongSchema = z.object({
  artists: DbArtistSchema.array(),
  audioPreviewUrl: z.url().nullable(),
  date: z.iso.datetime(),
  embedUrl: z.url(),
  id: z
    .string()
    .regex(/^[A-Za-z0-9]{22}$/)
    .length(22),
  thumbnailUrl: z.url(),
  title: z.string().min(1).max(255),
});

export const DbSongWriteSchema = DbSongSchema.pick({
  audioPreviewUrl: true,
  date: true,
  embedUrl: true,
  thumbnailUrl: true,
  title: true,
});

// For validating GraphQL input
export const SongInputSchema = z.object({
  artists: DbSongSchema.shape.artists,
  data: DbSongWriteSchema,
  id: DbSongSchema.shape.id,
});

export type DbSong = z.infer<typeof DbSongSchema>;
export type DbSongWrite = z.infer<typeof DbSongWriteSchema>;
export type SongId = DbSong["id"];

export const SongFilterSchema = z.object({
  searchTerm: z.string().optional(),
});

export type SongFilter = z.infer<typeof SongFilterSchema>;

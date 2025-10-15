import z from "zod";

export const DbSongSchema = z.object({
  id: z.uuid(),
  title: z.string().min(1).max(255),
});

export const DbSongWriteSchema = DbSongSchema.pick({
  title: true,
});

export type DbSong = z.infer<typeof DbSongSchema>;
export type DbSongWrite = z.infer<typeof DbSongWriteSchema>;
export type SongId = DbSong["id"];

export const SongFilterSchema = z.object({
  searchTerm: z.string().optional(),
});

export type SongFilter = z.infer<typeof SongFilterSchema>;

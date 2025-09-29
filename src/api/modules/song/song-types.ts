import z from "zod";

export const DbSongSchema = z.object({
  id: z.uuid(),
  title: z.string().min(1).max(255),
});

export type DbSong = z.infer<typeof DbSongSchema>;
export type SongId = DbSong["id"];

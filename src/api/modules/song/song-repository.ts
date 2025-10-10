import { type PrismaClient } from "@prisma/client";
import { type DbSong, DbSongSchema, type DbSongWrite, type SongId } from "./song-types.ts";

export interface SongRepository {
  create: (data: DbSongWrite) => Promise<DbSong>;
  findAll: () => Promise<Array<DbSong>>;
  findById: (id: SongId) => Promise<DbSong | null>;
}

export const getSongRepository = (prisma: PrismaClient): SongRepository => {
  return {
    create: async (data) => {
      const song = await prisma.song.create({
        data: {
          title: data.title,
        },
      });

      return DbSongSchema.parse(song);
    },

    findAll: async () => {
      const songs = await prisma.song.findMany();

      return DbSongSchema.array().parse(songs);
    },

    findById: async (id) => {
      const song = await prisma.song.findUnique({
        where: { id },
      });

      return DbSongSchema.parse(song);
    },
  };
};

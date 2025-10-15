import { type PrismaClient } from "@prisma/client";
import { type DbSong, DbSongSchema, type DbSongWrite, type SongFilter, type SongId } from "./song-types.ts";
import { type Page } from "../../../types/pagination.ts";

export interface SongRepository {
  create: (data: DbSongWrite) => Promise<DbSong>;
  findById: (id: SongId) => Promise<DbSong | null>;
  findMany: (filter: SongFilter, page: Page) => Promise<Array<DbSong>>;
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

    findById: async (id) => {
      const song = await prisma.song.findUnique({
        where: { id },
      });

      return DbSongSchema.parse(song);
    },

    findMany: async (filter, page) => {
      const songs = await prisma.song.findMany({
        cursor: page.after ? { id: page.after } : undefined,
        skip: page.after ? 1 : 0,
        take: page.first,
        where: {
          title: filter.searchTerm
            ? {
                contains: filter.searchTerm,
                mode: "insensitive",
              }
            : undefined,
        },
      });

      return DbSongSchema.array().parse(songs);
    },
  };
};

import { type Prisma, type PrismaClient } from "@prisma/client";
import {
  type DbArtist,
  type DbSong,
  DbSongSchema,
  type DbSongWrite,
  type SongFilter,
  type SongId,
} from "./song-types.ts";
import { type Page } from "../../../types/pagination.ts";

export interface SongRepository {
  create: (id: SongId, artists: Array<DbArtist>, data: DbSongWrite) => Promise<DbSong>;
  findById: (id: SongId) => Promise<DbSong | null>;
  findMany: (filter: SongFilter, page: Page) => Promise<Array<DbSong>>;
}

function parseSong(song: Prisma.SongGetPayload<{ include: { songArtist: { include: { artist: true } } } }>): DbSong {
  const { date, songArtist, ...data } = song;

  return DbSongSchema.parse({
    ...data,
    artists: songArtist.map((sa) => {
      return sa.artist;
    }),
    date: date.toISOString(),
  });
}

export const getSongRepository = (prisma: PrismaClient): SongRepository => {
  return {
    create: async (id, artists, data) => {
      await prisma.artist.createMany({
        data: artists,
        skipDuplicates: true,
      });

      const song = await prisma.song.create({
        data: {
          audioPreviewUrl: data.audioPreviewUrl,
          date: data.date,
          embedUrl: data.embedUrl,
          id,
          songArtist: {
            createMany: {
              data: artists.map((artist) => {
                return {
                  artistId: artist.id,
                };
              }),
            },
          },
          thumbnailUrl: data.thumbnailUrl,
          title: data.title,
        },
        include: { songArtist: { include: { artist: true } } },
      });

      return parseSong(song);
    },

    findById: async (id) => {
      const song = await prisma.song.findUnique({
        include: { songArtist: { include: { artist: true } } },
        where: { id },
      });

      if (!song) {
        return null;
      }

      return parseSong(song);
    },

    findMany: async (filter, page) => {
      const songs = await prisma.song.findMany({
        cursor: page.after ? { id: page.after } : undefined,
        include: { songArtist: { include: { artist: true } } },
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

      return songs.map((song) => {
        return parseSong(song);
      });
    },
  };
};

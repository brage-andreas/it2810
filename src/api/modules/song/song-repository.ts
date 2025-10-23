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

type SongWithIncludes = Prisma.SongGetPayload<{ include: { songArtist: { include: { artist: true } } } }>;

function parseSong(song: SongWithIncludes): DbSong {
  const { date, songArtist, ...data } = song;

  const artists = songArtist.map((sa) => {
    return sa.artist;
  });

  return DbSongSchema.parse({
    ...data,
    artists,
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

      const createSongArtistsArgs: Prisma.SongArtistCreateManyArgs = {
        data: artists.map((artist) => {
          return {
            artistId: artist.id,
            songId: id,
          };
        }),
      };

      const song = await prisma.song.create({
        data: {
          audioPreviewUrl: data.audioPreviewUrl,
          date: data.date,
          embedUrl: data.embedUrl,
          id,
          songArtist: {
            createMany: createSongArtistsArgs,
          },
          thumbnailUrl: data.thumbnailUrl,
          title: data.title,
        },
        include: {
          songArtist: {
            include: {
              artist: true,
            },
          },
        },
      });

      return parseSong(song);
    },

    findById: async (id) => {
      const song = await prisma.song.findUnique({
        include: {
          songArtist: {
            include: {
              artist: true,
            },
          },
        },
        where: {
          id,
        },
      });

      if (!song) {
        return null;
      }

      return parseSong(song);
    },

    findMany: async (filter, page) => {
      const cursor = page.after ? { id: page.after } : undefined;
      const skip = page.after ? 1 : 0;

      const search = filter.searchTerm?.trim();
      const title: Prisma.SongWhereInput["title"] | undefined = search
        ? {
            contains: search,
            mode: "insensitive",
          }
        : undefined;

      const songs = await prisma.song.findMany({
        cursor,
        include: {
          songArtist: {
            include: {
              artist: true,
            },
          },
        },
        skip,
        take: page.first,
        where: {
          title,
        },
      });

      return songs.map((song) => {
        return parseSong(song);
      });
    },
  };
};

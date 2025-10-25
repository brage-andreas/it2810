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

const SONG_INCLUDES = {
  songArtist: {
    include: {
      artist: true,
    },
  },
} satisfies Prisma.SongInclude;

type SongWithIncludes = Prisma.SongGetPayload<{ include: typeof SONG_INCLUDES }>;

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

      const createSongArtistsArgs: Prisma.SongArtistCreateManySongInputEnvelope = {
        data: artists.map((artist) => {
          return {
            artistId: artist.id,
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
        include: SONG_INCLUDES,
      });

      return parseSong(song);
    },

    findById: async (id) => {
      const song = await prisma.song.findUnique({
        include: SONG_INCLUDES,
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
      let title: Prisma.SongWhereInput["title"] | undefined = undefined;

      if (search) {
        title = {
          contains: search,
          mode: "insensitive",
        };
      }

      const songs = await prisma.song.findMany({
        cursor,
        include: SONG_INCLUDES,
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

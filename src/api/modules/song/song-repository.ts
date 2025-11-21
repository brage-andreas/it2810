import { type Prisma, type PrismaClient } from "@prisma/client";
import { type Song, type SongFilter, type SongPage, SongSchema, type SongWrite } from "./song-types.ts";
import { type ArtistId, type SongId, SongIdSchema, type Username } from "../../types/id.ts";
import { type ArtistWrite } from "../artist/artist-types.ts";

export interface SongRepository {
  countByArtistId: (artistId: ArtistId) => Promise<number>;
  countByUsername: (username?: Username) => Promise<number>;
  countFavoritedByUsername: (username?: Username) => Promise<number>;
  create: (songId: SongId, artists: Array<ArtistWrite>, data: SongWrite) => Promise<Song>;
  findById: (songId: SongId) => Promise<null | Song>;
  findFavoriteIdsByUsername: (username: Username) => Promise<Array<SongId>>;
  findMany: (filter: SongFilter, page: SongPage) => Promise<Array<Song>>;
}

const SONG_INCLUDES = {
  songArtist: {
    include: {
      artist: {
        include: {
          artistGenre: {
            include: {
              genre: true,
            },
          },
        },
      },
    },
  },
} satisfies Prisma.SongInclude;

type SongWithIncludes = Prisma.SongGetPayload<{ include: typeof SONG_INCLUDES }>;

/** Flattens nested song data, including flattening artist and genre relationships */
function parseSong(song: SongWithIncludes): Song {
  const { songArtist, ...data } = song;

  const artists = songArtist.map(({ artist }) => {
    const { artistGenre, ...artistData } = artist;

    const genres = artistGenre.map(({ genre }) => {
      return genre.name;
    });

    return {
      ...artistData,
      genres,
    };
  });

  return SongSchema.parse({
    ...data,
    artists,
  });
}

export const getSongRepository = (prisma: PrismaClient): SongRepository => {
  return {
    countByArtistId: async (artistId) => {
      const count = await prisma.songArtist.count({
        where: {
          artistId,
        },
      });

      return count;
    },

    countByUsername: async (username) => {
      let createdBy: Prisma.SongWhereInput["createdBy"] = undefined;

      if (username) {
        createdBy = {
          equals: username,
        };
      }

      const count = await prisma.song.count({
        where: {
          createdBy,
        },
      });

      return count;
    },

    countFavoritedByUsername: async (username) => {
      const count = await prisma.songFavorite.count({
        where: {
          username,
        },
      });

      return count;
    },

    create: async (id, artists, data) => {
      const allGenres = artists.flatMap((artist) => {
        return artist.genres;
      });

      const uniqueGenres: Array<Prisma.GenreCreateManyInput> = [...new Set(allGenres)].map((name) => {
        return { name };
      });

      await prisma.genre.createMany({
        data: uniqueGenres,
        skipDuplicates: true,
      });

      await prisma.artist.createMany({
        // We don't want to include genres here
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        data: artists.map(({ genres, ...artistData }) => {
          return artistData;
        }),
        skipDuplicates: true,
      });

      const createArtistGenresArgs: Array<Prisma.ArtistGenreCreateManyInput> = artists.flatMap((artist) => {
        return artist.genres.map((genre) => {
          return {
            artistId: artist.id,
            genreName: genre,
          };
        });
      });

      await prisma.artistGenre.createMany({
        data: createArtistGenresArgs,
        skipDuplicates: true,
      });

      const createSongArtistsArgs: Prisma.SongArtistCreateManySongInputEnvelope = {
        data: artists.map((artist) => {
          return {
            artistId: artist.id,
          };
        }),
        skipDuplicates: true,
      };

      const song = await prisma.song.create({
        data: {
          createdBy: data.createdBy,
          id,
          imageUrl: data.imageUrl,
          popularity: data.popularity,
          previewUrl: data.previewUrl,
          releasedAt: data.releasedAt,
          songArtist: {
            createMany: createSongArtistsArgs,
          },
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

    findFavoriteIdsByUsername: async (username) => {
      const songFavorites = await prisma.songFavorite.findMany({
        select: {
          songId: true,
        },
        where: {
          username,
        },
      });

      const ids = songFavorites.map((songFavorite) => {
        return songFavorite.songId;
      });

      return SongIdSchema.array().parse(ids);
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

      let songArtist: Prisma.SongWhereInput["songArtist"] | undefined = undefined;

      if (filter.artistIds) {
        songArtist = {
          some: {
            artistId: {
              in: filter.artistIds,
            },
          },
        };
      }

      let songsByIds: Prisma.SongWhereInput["id"] | undefined = undefined;

      if (filter.songIds && filter.songIds.length > 0) {
        songsByIds = {
          in: filter.songIds,
        };
      }

      let createdBy: Prisma.SongWhereInput["createdBy"] = undefined;

      if (filter.createdBy) {
        createdBy = {
          equals: filter.createdBy,
        };
      }

      let songFavorites: Prisma.SongWhereInput["songFavorites"] = undefined;

      if (filter.favoriteUsernames) {
        songFavorites = {
          some: {
            username: {
              in: filter.favoriteUsernames,
            },
          },
        };
      }

      let orderBy: Prisma.SongOrderByWithRelationInput | undefined = undefined;

      if (filter.orderBy) {
        const direction = filter.orderDirection ?? "asc";

        switch (filter.orderBy) {
          case "createdAt": {
            orderBy = {
              createdAt: direction,
            };

            break;
          }

          case "popularity": {
            orderBy = {
              popularity: direction,
            };

            break;
          }

          case "releasedAt": {
            orderBy = {
              releasedAt: direction,
            };

            break;
          }

          case "reviewCount": {
            orderBy = {
              reviews: {
                _count: direction,
              },
            };

            break;
          }
        }
      }

      const songs = await prisma.song.findMany({
        cursor,
        include: SONG_INCLUDES,
        orderBy,
        skip,
        take: page.first,
        where: {
          createdBy,
          id: songsByIds,
          songArtist,
          songFavorites,
          title,
        },
      });

      return songs.map((song) => {
        return parseSong(song);
      });
    },
  };
};

import { type Prisma, type PrismaClient } from "@prisma/client";
import z from "zod";
import { type Artist, type ArtistFilter, type ArtistPage, ArtistSchema } from "./artist-types.ts";
import { type ArtistId } from "../../types/id.ts";

const ARTIST_INCLUDES = {
  artistGenre: {
    include: {
      genre: true,
    },
  },
} satisfies Prisma.ArtistInclude;

export interface ArtistRepository {
  averageRatingById: (artistId: ArtistId) => Promise<null | number>;
  findById: (artistId: ArtistId) => Promise<Artist | null>;
  findMany: (filter: ArtistFilter, page: ArtistPage) => Promise<Array<Artist>>;
}

type ArtistWithIncludes = Prisma.ArtistGetPayload<{ include: typeof ARTIST_INCLUDES }>;

/** Flattens nested artist data */
function parseArtist(artist: ArtistWithIncludes): Artist {
  const { artistGenre, ...data } = artist;

  const genres = artistGenre.map(({ genre }) => {
    return genre.name;
  });

  return ArtistSchema.parse({ ...data, genres });
}

export const getArtistRepository = (prisma: PrismaClient): ArtistRepository => {
  return {
    averageRatingById: async (artistId) => {
      const result = await prisma.review.aggregate({
        _avg: {
          rating: true,
        },
        where: {
          song: {
            songArtist: {
              some: {
                artistId,
              },
            },
          },
        },
      });

      return z.number().nullable().parse(result._avg.rating);
    },

    findById: async (id) => {
      const artist = await prisma.artist.findUnique({
        include: ARTIST_INCLUDES,
        where: {
          id,
        },
      });

      if (!artist) {
        return null;
      }

      return parseArtist(artist);
    },

    findMany: async (filter, page) => {
      const cursor = page.after ? { id: page.after } : undefined;
      const skip = page.after ? 1 : 0;
      const take = page.first + 1;

      const search = filter.searchTerm?.trim();
      let name: Prisma.ArtistWhereInput["name"] | undefined = undefined;

      if (search) {
        name = {
          contains: search,
          mode: "insensitive",
        };
      }

      const songSearchTerm = filter.songSearchTerm?.trim();
      let songArtist: Prisma.ArtistWhereInput["songArtist"] | undefined = undefined;

      if (songSearchTerm || filter.favoriteUsernames) {
        let songSearch: Prisma.SongWhereInput["title"] | undefined = undefined;

        if (songSearchTerm) {
          songSearch = {
            contains: songSearchTerm,
            mode: "insensitive",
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

        songArtist = {
          some: {
            song: {
              AND: [
                {
                  title: songSearch,
                },
                {
                  songFavorites,
                },
              ],
            },
          },
        };
      }

      let orderBy: Prisma.ArtistOrderByWithRelationInput | undefined = undefined;

      if (filter.orderBy) {
        const direction = filter.orderDirection ?? "asc";

        switch (filter.orderBy) {
          case "name": {
            orderBy = {
              name: direction,
            };

            break;
          }

          case "popularity": {
            orderBy = {
              popularity: direction,
            };

            break;
          }
        }
      }

      const artists = await prisma.artist.findMany({
        cursor,
        include: ARTIST_INCLUDES,
        orderBy,
        skip,
        take,
        where: {
          name,
          songArtist,
        },
      });

      return artists.map((artist) => {
        return parseArtist(artist);
      });
    },
  };
};

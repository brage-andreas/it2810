import { type Artist as DbArtist, type Prisma, type PrismaClient } from "@prisma/client";
import { type Artist, type ArtistFilter, type ArtistPage, ArtistSchema } from "./artist-types.ts";
import { type ArtistId } from "../../types/id.ts";

export interface ArtistRepository {
  findById: (artistId: ArtistId) => Promise<Artist | null>;
  findMany: (filter: ArtistFilter, page: ArtistPage) => Promise<Array<Artist>>;
}

function parseArtist(artist: DbArtist): Artist {
  return ArtistSchema.parse(artist);
}

export const getArtistRepository = (prisma: PrismaClient): ArtistRepository => {
  return {
    findById: async (id) => {
      const artist = await prisma.artist.findUnique({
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

      const search = filter.searchTerm?.trim();
      let name: Prisma.ArtistWhereInput["name"] | undefined = undefined;

      if (search) {
        name = {
          contains: search,
          mode: "insensitive",
        };
      }

      let orderBy: Prisma.ArtistOrderByWithRelationInput | undefined = undefined;

      if (filter.orderBy) {
        const direction = filter.orderDirection ?? "asc";

        switch (filter.orderBy) {
          case "name": {
            {
              orderBy = {
                name: "asc",
              };
            }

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
        orderBy,
        skip,
        take: page.first + 1,
        where: {
          name,
        },
      });

      return artists.map((artist) => {
        return parseArtist(artist);
      });
    },
  };
};

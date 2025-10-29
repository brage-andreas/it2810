import { ArtistFilterInputSchema, ArtistIdSchema } from "./artist-types.ts";
import { type Resolvers } from "../../../types/resolvers.ts";

export const Query: Resolvers["Query"] = {
  artist: async (_, { id }, ctx) => {
    const artistId = ArtistIdSchema.parse(id);

    const artist = await ctx.service.artist.findById(artistId);

    return artist;
  },

  artists: async (_, { input }, ctx) => {
    const filter = ArtistFilterInputSchema.parse(input);

    const searchTerm = filter.searchTerm?.trim();
    const after = filter.after;
    const first = filter.first + 1;

    const artists = await ctx.service.artist.findMany({ searchTerm }, { after, first });

    const nodes = artists;

    const endCursor = artists.at(-1)?.id ?? null;
    const hasNextPage = artists.length > first;

    return {
      nodes,
      pageInfo: {
        endCursor,
        hasNextPage,
      },
    };
  },
};

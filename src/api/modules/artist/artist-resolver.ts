import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { ArtistIdSchema, type Username } from "../../types/id.ts";
import { ArtistFilterInputSchema } from "./artist-types.ts";
import { getPageSchema } from "../../types/pagination.ts";
import { UnauthorizedError } from "../error.ts";

export const Artist: Resolvers["Artist"] = {
  averageRating: async (parent, _, ctx) => {
    const averageRating = await ctx.service.artist.averageRatingById(parent.id);

    return averageRating;
  },

  songCount: async (parent, _, ctx) => {
    const count = await ctx.service.song.countByArtistId(parent.id);

    return count;
  },
};

export const Query: Resolvers["Query"] = {
  artist: async (_, { id }, ctx) => {
    const artistId = ArtistIdSchema.parse(id);

    const artist = await ctx.service.artist.findById(artistId);

    return artist;
  },

  artists: async (_, { after, first, input }, ctx) => {
    const filter = ArtistFilterInputSchema.parse(input);
    const page = getPageSchema(ArtistIdSchema).parse({ after, first });

    let favoriteUsernames: Array<Username> | undefined = undefined;

    if (filter.hasFavoritedSong) {
      if (!ctx.user) {
        throw new UnauthorizedError("Unauthorized access for this request.");
      }

      favoriteUsernames = [ctx.user.username];
    }

    const data = await ctx.service.artist.findMany(
      {
        favoriteUsernames,
        orderBy: filter.orderBy,
        orderDirection: filter.orderDirection,
        searchTerm: filter.searchTerm?.trim(),
        songSearchTerm: filter.songSearchTerm?.trim(),
      },
      // We fetch one extra to determine if there's a next page
      { after: page.after, first: page.first + 1 }
    );

    // We slice off the extra item before returning
    const artists = data.slice(0, page.first);

    const endCursor = artists.at(-1)?.id ?? null;
    const hasNextPage = data.length > page.first;

    return {
      nodes: artists,
      pageInfo: {
        endCursor,
        hasNextPage,
      },
    };
  },
};

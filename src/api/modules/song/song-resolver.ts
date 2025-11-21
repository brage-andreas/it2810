import { SongFilterInputSchema, SongInputSchema, SongWriteSchema } from "./song-types.ts";
import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { SongIdSchema, type Username } from "../../types/id.ts";
import { getPageSchema } from "../../types/pagination.ts";
import { UnauthorizedError } from "../error.ts";

export const Song: Resolvers["Song"] = {
  averageRating: async (song, _args, ctx) => {
    const rating = await ctx.loader.review.averageRatingBySongId.load(song.id);

    return rating;
  },

  reviewCount: async (song, _args, ctx) => {
    const count = await ctx.loader.review.reviewCountBySongId.load(song.id);

    return count;
  },

  reviews: async (song, _args, ctx) => {
    const reviews = await ctx.loader.review.reviewsBySongId.load(song.id);

    return reviews;
  },
};

export const Query: Resolvers["Query"] = {
  song: async (_, { id }, ctx) => {
    const songId = SongIdSchema.parse(id);

    const song = await ctx.service.song.getById(songId);

    return song;
  },

  songs: async (_, { after, first, input }, ctx) => {
    const filter = SongFilterInputSchema.parse(input);
    const page = getPageSchema(SongIdSchema).parse({ after, first });

    let favoriteUsernames: Array<Username> | undefined = undefined;

    if (filter.isFavorite) {
      if (!ctx.user) {
        throw new UnauthorizedError("Unauthorized access for this request.");
      }

      favoriteUsernames = [ctx.user.username];
    }

    const searchTerm = filter.searchTerm?.trim();

    const data = await ctx.service.song.findMany(
      {
        artistIds: filter.artistIds,
        createdBy: filter.createdBy,
        favoriteUsernames,
        orderBy: filter.orderBy,
        orderDirection: filter.orderDirection,
        searchTerm,
        songIds: filter.songIds,
      },
      // We fetch one extra to determine if there's a next page
      { after: page.after, first: page.first + 1 }
    );

    // We slice off the extra item before returning
    const songs = data.slice(0, page.first);

    const endCursor = songs.at(-1)?.id ?? null;
    const hasNextPage = data.length > page.first;

    return {
      nodes: songs,
      pageInfo: {
        endCursor,
        hasNextPage,
      },
    };
  },
};

export const Mutation: Resolvers["Mutation"] = {
  createSong: async (_, { input }, ctx) => {
    if (!ctx.user) {
      throw new UnauthorizedError("Unauthorized access for this request.");
    }

    const { artists, data: inputData, id } = SongInputSchema.parse(input);

    const data = SongWriteSchema.parse({ ...inputData, createdBy: ctx.user.username });

    return await ctx.service.song.create(id, artists, data);
  },
};

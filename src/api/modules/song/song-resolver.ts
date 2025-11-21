import { SongIdSchema, type Username, UsernameSchema } from "../../types/id.ts";
import { SongFilterInputSchema, SongInputSchema } from "./song-types.ts";
import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { getPageSchema } from "../../types/pagination.ts";
import { UnauthorizedError } from "../error.ts";

export const Song: Resolvers["Song"] = {
  averageRating: async (song, _args, ctx) => {
    return await ctx.loader.review.averageRatingBySongId.load(song.id);
  },

  reviewCount: async (song, _args, ctx) => {
    return await ctx.loader.review.reviewCountBySongId.load(song.id);
  },

  reviews: async (song, _args, ctx) => {
    return await ctx.loader.review.reviewsBySongId.load(song.id);
  },
};

export const Query: Resolvers["Query"] = {
  song: async (_, { id }, ctx) => {
    const songId = SongIdSchema.parse(id);

    return await ctx.service.song.getById(songId);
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
      { after: page.after, first: page.first + 1 }
    );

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

    const username = UsernameSchema.parse(ctx.user.username);

    const { artists, data, id } = SongInputSchema.parse({ ...input, data: { ...input.data, createdBy: username } });

    return await ctx.service.song.create(id, artists, data);
  },
};

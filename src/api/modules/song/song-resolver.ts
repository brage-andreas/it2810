import { type DbSong as SongType } from "./song-types.ts";
import { type Ctx } from "../core.ts";

export const Query = {
  song: async (_: unknown, { id }: { id: string }, ctx: Ctx) => {
    return ctx.service.song.getById(id);
  },

  songs: async (
    _: unknown,
    { after, first, searchTerm }: { after: null | string; first: number; searchTerm: string },
    ctx: Ctx
  ) => {
    const data = await ctx.service.song.list({ searchTerm }, { after, first: first + 1 });
    const songs = data.slice(0, first);

    return {
      nodes: songs,
      pageInfo: {
        endCursor: songs.length > 0 ? songs.at(-1)?.id : null,
        hasNextPage: data.length > first,
      },
    };
  },
};

export const Mutation = {};

export const Song = {
  averageRating: async (song: SongType, _args: unknown, ctx: Ctx) => {
    return await ctx.loader.review.averageRatingBySongId.load(song.id);
  },

  reviews: async (song: SongType, _args: unknown, ctx: Ctx) => {
    return await ctx.loader.review.reviewsBySongId.load(song.id);
  },
};

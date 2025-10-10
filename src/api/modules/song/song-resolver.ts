import { type DbSong as SongType } from "./song-types.ts";
import { type Ctx } from "../core.ts";

export const Query = {
  song: async (_: unknown, { id }: { id: string }, ctx: Ctx) => {
    return ctx.service.song.getById(id);
  },

  songs: async (_: unknown, { limit }: { limit: number }, ctx: Ctx) => {
    return ctx.service.song.list({ limit });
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

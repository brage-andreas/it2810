import { type Resolvers } from "../../../types/resolvers.ts";
import { SongInputSchema } from "./song-types.ts";

export const Query: Resolvers["Query"] = {
  song: async (_, { id }, ctx) => {
    const [song, reviews, averageRating] = await Promise.all([
      ctx.service.song.getById(id),
      ctx.loader.review.reviewsBySongId.load(id),
      ctx.loader.review.averageRatingBySongId.load(id),
    ]);

    return {
      ...song,
      averageRating,
      reviews,
    };
  },

  songs: async (_, options, ctx) => {
    const searchTerm = options.searchTerm?.trim();
    const after = options.after;
    const first = options.first + 1;

    const songs = await ctx.service.song.findMany({ searchTerm }, { after, first });
    const songIds = songs.map((song) => {
      return song.id;
    });

    const [loadedReviews, loadedAverageRatings] = await Promise.all([
      ctx.loader.review.reviewsBySongId.loadMany(songIds),
      ctx.loader.review.averageRatingBySongId.loadMany(songIds),
    ]);

    const nodes = songs.map((song, index) => {
      // Loaders should always be made so they return in the same order as requested
      // Therefore it is safe to use the index to get the correct loaded data
      const averageRating = loadedAverageRatings[index] instanceof Error ? null : loadedAverageRatings[index];
      const reviews = loadedReviews[index] instanceof Error ? [] : loadedReviews[index];

      return {
        ...song,
        averageRating,
        reviews,
      };
    });

    const endCursor = songs.length > 0 ? songs.at(-1)?.id : null;
    const hasNextPage = songs.length > first;

    return {
      nodes,
      pageInfo: {
        endCursor,
        hasNextPage,
      },
    };
  },
};

export const Mutation: Resolvers["Mutation"] = {
  createSong: async (_, { input }, ctx) => {
    const { artists, data, id } = SongInputSchema.parse(input);

    return await ctx.service.song.create(id, artists, data);
  },
};

export const Song: Resolvers["Song"] = {
  averageRating: async (song, _args, ctx) => {
    return await ctx.loader.review.averageRatingBySongId.load(song.id);
  },

  reviews: async (song, _args, ctx) => {
    return await ctx.loader.review.reviewsBySongId.load(song.id);
  },
};

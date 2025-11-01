import { SongFilterInputSchema, SongIdSchema, SongInputSchema, SongSchema } from "./song-types.ts";
import { getPageSchema } from "../../../types/pagination.ts";
import { type Resolvers } from "../../../types/resolvers.ts";

export const Query: Resolvers["Query"] = {
  song: async (_, { id }, ctx) => {
    const songId = SongIdSchema.parse(id);

    const [song, reviews, averageRating] = await Promise.all([
      ctx.service.song.getById(songId),
      ctx.loader.review.reviewsBySongId.load(songId),
      ctx.loader.review.averageRatingBySongId.load(songId),
    ]);

    return {
      ...song,
      averageRating,
      reviews,
    };
  },

  songs: async (_, { after, first, input }, ctx) => {
    const filter = SongFilterInputSchema.parse(input);
    const page = getPageSchema(SongIdSchema).parse({ after, first });

    const searchTerm = filter.searchTerm?.trim();

    const songs = await ctx.service.song.findMany(
      { ...filter, searchTerm },
      { after: page.after, first: page.first + 1 }
    );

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

    const endCursor = songs.at(-1)?.id ?? null;
    const hasNextPage = songs.length > page.first;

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
    const { id: songId } = SongSchema.parse(song);

    return await ctx.loader.review.averageRatingBySongId.load(songId);
  },

  reviews: async (song, _args, ctx) => {
    const { id: songId } = SongSchema.parse(song);

    return await ctx.loader.review.reviewsBySongId.load(songId);
  },
};

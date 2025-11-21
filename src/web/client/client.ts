import { relayPagination } from "@urql/exchange-graphcache/extras";
import { cacheExchange } from "@urql/exchange-graphcache";
import { createClient, fetchExchange } from "urql";
import {
  type CreateReviewMutation,
  type CreateSongMutation,
  type SetSongFavoriteMutation,
  type UpdateReviewMutation,
} from "../types/client-graphql-types.ts";

interface SongsArgs {
  input?: {
    isFavorite?: boolean;
  };
}

const apiOriginUrl = import.meta.env.VITE_API_ORIGIN_URL;

if (!apiOriginUrl) {
  throw new Error("Missing VITE_API_ORIGIN_URL in environment variables.");
}

export const client = createClient({
  exchanges: [
    cacheExchange({
      keys: {
        AggregatedStatistics: (data) => {
          return data.username?.toString() ?? null;
        },
        Statistics: () => {
          return null;
        },
        User: (data) => {
          return data.username?.toString() ?? null;
        },
        UserWithFavorites: (data) => {
          return data.username?.toString() ?? null;
        },
      },
      resolvers: {
        Query: {
          artists: relayPagination(),
          reviews: relayPagination(),
          songs: relayPagination(),
          users: relayPagination(),
        },
      },
      updates: {
        Mutation: {
          createReview: (_result: CreateReviewMutation, _args, cache) => {
            const songId = _result.createReview.song.id;

            if (songId) {
              cache.invalidate("Query", "Song", { songId });
              cache.invalidate("Query", "myReview", { input: songId });
            }

            // Invalidates cached users and reviewcounts for updating the leaderboard
            for (const field of cache.inspectFields("Query").filter((field) => {
              return field.fieldName === "users";
            })) {
              cache.invalidate("Query", field.fieldKey);
            }

            const allQueries = cache.inspectFields("Query");

            const statisticsQueries = allQueries.filter((f) => {
              return f.fieldName === "statistics";
            });

            for (const query of statisticsQueries) {
              cache.invalidate("Query", "statistics", query.arguments || {});
            }

            const reviewsQueries = allQueries.filter((f) => {
              return f.fieldName === "reviews";
            });

            for (const query of reviewsQueries) {
              cache.invalidate("Query", "reviews", query.arguments || {});
            }
          },
          createSong: (_result: CreateSongMutation, _args, cache) => {
            const allQueries = cache.inspectFields("Query");
            const songsQueries = allQueries.filter((f) => {
              return f.fieldName === "songs";
            });

            for (const query of songsQueries) {
              cache.invalidate("Query", "songs", query.arguments || {});
            }

            const artistQueries = allQueries.filter((f) => {
              return f.fieldName === "artists";
            });

            for (const query of artistQueries) {
              cache.invalidate("Query", "artists", query.arguments || {});
            }

            const statisticsQueries = allQueries.filter((f) => {
              return f.fieldName === "statistics";
            });

            for (const query of statisticsQueries) {
              cache.invalidate("Query", "statistics", query.arguments || {});
            }
          },
          setSongFavorite: (_result: SetSongFavoriteMutation, _args, cache) => {
            const allQueries = cache.inspectFields("Query");
            const songsQueries = allQueries.filter((f) => {
              return f.fieldName === "songs";
            });

            // We only need to invalidate the songs queries that are filtering by isFavorite as those are the only ones affected by this mutation
            for (const query of songsQueries) {
              const args = query.arguments as SongsArgs | undefined;

              if (args?.input?.isFavorite === true) {
                cache.invalidate("Query", "songs", query.arguments);
              }
            }

            const statisticsQueries = allQueries.filter((f) => {
              return f.fieldName === "statistics";
            });

            for (const query of statisticsQueries) {
              cache.invalidate("Query", "statistics", query.arguments || {});
            }
          },
          updateReview: (_result: UpdateReviewMutation, _args, cache) => {
            const username = _result.updateReview.user.username;

            if (username) {
              cache.invalidate("Query", "myReview", { username });
            }

            const songId = _result.updateReview.song.id;

            if (songId) {
              cache.invalidate("Query", "Song", { songId });
            }
          },
        },
      },
    }),
    fetchExchange,
  ],
  fetchOptions: () => {
    return {
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    };
  },
  url: `${apiOriginUrl}/graphql`,
});

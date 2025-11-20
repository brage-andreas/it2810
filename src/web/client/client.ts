import { relayPagination } from "@urql/exchange-graphcache/extras";
import { cacheExchange } from "@urql/exchange-graphcache";
import { createClient, fetchExchange } from "urql";
import {
  type CreateReviewMutation,
  type CreateSongMutation,
  type UpdateReviewMutation,
} from "../types/client-graphql-types.ts";

const apiOriginUrl = import.meta.env.VITE_API_ORIGIN_URL;

if (!apiOriginUrl) {
  throw new Error("Missing VITE_API_ORIGIN_URL in environment variables.");
}

export const client = createClient({
  exchanges: [
    cacheExchange({
      keys: {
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
          },
          createSong: (_result: CreateSongMutation, _args, cache) => {
            const allQueries = cache.inspectFields("Query");
            const songQueries = allQueries.filter((f) => {
              return f.fieldName === "songs";
            });

            for (const query of songQueries) {
              cache.invalidate("Query", "songs", query.arguments || {});
            }

            const artistQueries = allQueries.filter((f) => {
              return f.fieldName === "artists";
            });

            for (const query of artistQueries) {
              cache.invalidate("Query", "artists", query.arguments || {});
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

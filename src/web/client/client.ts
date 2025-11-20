import { relayPagination } from "@urql/exchange-graphcache/extras";
import { cacheExchange } from "@urql/exchange-graphcache";
import { createClient, fetchExchange } from "urql";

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
          createReview: (_result, _args, cache) => {
            // Invalidates cached users and reviewcounts for updating the leaderboard
            for (const field of cache.inspectFields("Query").filter((field) => {
              return field.fieldName === "users";
            })) {
              cache.invalidate("Query", field.fieldKey);
            }
          },
          createSong: (_result, _args, cache) => {
            const all = cache.inspectFields("Query");
            const targets = all.filter((f) => {
              return f.fieldName === "songs";
            });

            for (const t of targets) {
              cache.invalidate("Query", "songs", t.arguments || {});
            }

            const artistQueries = all.filter((f) => {
              return f.fieldName === "artists";
            });

            for (const query of artistQueries) {
              cache.invalidate("Query", "artists", query.arguments || {});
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

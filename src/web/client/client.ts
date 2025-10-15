import { relayPagination } from "@urql/exchange-graphcache/extras";
import { cacheExchange } from "@urql/exchange-graphcache";
import { createClient, fetchExchange } from "urql";

export const client = createClient({
  exchanges: [
    cacheExchange({
      resolvers: {
        Query: {
          songs: relayPagination(),
        },
      },
    }),
    fetchExchange,
  ],
  fetchOptions: () => {
    return {
      headers: { "Content-Type": "application/json" },
    };
  },
  url: "http://localhost:4000/graphql",
});

import { cacheExchange, createClient, fetchExchange } from "urql";

export const client = createClient({
  exchanges: [cacheExchange, fetchExchange],
  fetchOptions: () => {
    return {
      headers: { "Content-Type": "application/json" },
    };
  },
  url: "http://localhost:4000/graphql",
});

import "dotenv/config";
import { startStandaloneServer } from "@apollo/server/standalone";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { ApolloServer } from "@apollo/server";
import { createContext, type Ctx } from "./modules/core.ts";
import { resolvers } from "./modules/resolvers.ts";
import { formatError } from "./modules/error.ts";
import { typeDefs } from "./graphql-schema.ts";

const schema = makeExecutableSchema({
  resolvers,
  typeDefs,
});

const server = new ApolloServer<Ctx>({
  formatError,
  schema,
});

const { url } = await startStandaloneServer(server, {
  // eslint-disable-next-line @typescript-eslint/require-await
  context: async () => {
    return createContext();
  },
  listen: {
    port: 4000,
  },
});

console.log(`Server ready at ${url}`);

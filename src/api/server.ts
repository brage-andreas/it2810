import { startStandaloneServer } from "@apollo/server/standalone";
import { ApolloServer } from "@apollo/server";
import { createContext, type Ctx } from "./modules/core.ts";
import { resolvers } from "./modules/resolvers.ts";
import { typeDefs } from "./graphql-schema.ts";

const context = createContext();
const server = new ApolloServer<Ctx>({ resolvers, typeDefs });

const { url } = await startStandaloneServer(server, {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/require-await
  context: async (_args) => {
    return context;
  },
  listen: { port: 4000 },
});

console.log(`Server ready at ${url}`);

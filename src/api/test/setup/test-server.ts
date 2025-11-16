import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { expressMiddleware } from "@as-integrations/express5";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { ApolloServer } from "@apollo/server";
import bodyParser from "body-parser";
import express from "express";
import http from "node:http";
import getCors from "cors";
import { createContext, type Ctx } from "../../modules/core.ts";
import { resolvers } from "../../graphql/resolvers.ts";
import { typeDefs } from "../../graphql/type-defs.ts";
import { formatError } from "../../modules/error.ts";
import { CLIENT_ORIGIN_URL } from "../../env.ts";

const PATH = "/graphql";
const PORT = 4000;

const schema = makeExecutableSchema({
  resolvers,
  typeDefs,
});

const app = express();
const httpServer = http.createServer(app);

const apollo = new ApolloServer<Ctx>({
  formatError,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  schema,
});

await apollo.start();

const cors = getCors({
  credentials: true,
  origin: CLIENT_ORIGIN_URL,
});

const middleware = expressMiddleware(apollo, {
  context: async ({ req, res }) => {
    return createContext({ req, res });
  },
});

app.use(PATH, cors, bodyParser.json(), middleware);

httpServer.listen(PORT, () => {
  console.log(`Server ready at http://localhost:${PORT}/graphql`);
});

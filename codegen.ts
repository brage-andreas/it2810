import { type CodegenConfig } from "@graphql-codegen/cli";
import { API_ORIGIN_URL } from "./src/api/env.ts";

// https://the-guild.dev/graphql/codegen/docs/config-reference/codegen-config
const config: CodegenConfig = {
  // This is where it looks for queries and mutations
  documents: ["src/**/*.{ts,tsx,graphql}"],
  generates: {
    "./src/api/types/__generated__/resolvers.ts": {
      config: {
        // This is relative to the output file
        contextType: "../../modules/core#Ctx",
        mappers: {
          Artist: "../../modules/artist/artist-types#Artist",
          Review: "../../modules/review/review-types#Review",
          Song: "../../modules/song/song-types#Song",
          User: "../../modules/user/user-types#User",
        },
        mapperTypeSuffix: "Model",
        useTypeImports: true,
      },
      plugins: ["typescript", "typescript-resolvers"],
    },

    "./src/web/types/__generated__/": {
      config: {
        useTypeImports: true,
      },
      preset: "client",
    },
  },
  ignoreNoDocuments: true,
  schema: {
    [`${API_ORIGIN_URL}/graphql`]: {
      headers: {
        "content-type": "application/json",
      },
    },
  },
};

export default config;

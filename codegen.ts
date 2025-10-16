import { type CodegenConfig } from "@graphql-codegen/cli";

// https://the-guild.dev/graphql/codegen/docs/config-reference/codegen-config
const config: CodegenConfig = {
  // This is where it looks for queries and mutations
  documents: ["src/**/*.{ts,tsx,graphql}"],
  generates: {
    "./src/types/__generated__/": {
      config: {
        useTypeImports: true,
      },
      preset: "client",
    },

    "./src/types/__generated__/resolvers.ts": {
      config: {
        // This is relative to the output file
        contextType: "../../api/modules/core#Ctx",
        useTypeImports: true,
      },
      plugins: ["typescript", "typescript-resolvers"],
    },
  },
  ignoreNoDocuments: true,
  schema: {
    "http://localhost:4000/graphql": {
      headers: {
        "content-type": "application/json",
      },
    },
  },
};

export default config;

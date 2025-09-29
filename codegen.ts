import { type CodegenConfig } from "@graphql-codegen/cli";

// https://the-guild.dev/graphql/codegen/docs/config-reference/codegen-config
const config: CodegenConfig = {
  // This is where it looks for queries and mutations
  documents: ["src/**/*.{ts,tsx,graphql}"],
  generates: {
    "./src/types/": {
      config: {
        useTypeImports: true,
      },
      preset: "client",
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

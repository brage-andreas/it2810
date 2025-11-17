import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  entry: ["src/api/server.ts"],
  external: [
    "express",
    "body-parser",
    "http-errors",
    "depd",
    "graphql",
    "@apollo/server",
    "@graphql-tools/schema",
    "graphql-tag",
    "@prisma/client",
    "prisma",
  ],

  format: ["esm"],
  outDir: "dist",
  platform: "node",
  sourcemap: true,
  target: "node18",
});

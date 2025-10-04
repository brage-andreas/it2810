import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/project2/",
  build: {
    emptyOutDir: true,
    outDir: "../../dist/web",
  },
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    tailwindcss(),
  ],
  publicDir: "../../public",
  root: "src/web",
  server: {
    port: 5173,
    proxy: {
      "/graphql": {
        changeOrigin: true,
        target: "http://localhost:4000",
      },
    },
  },
});

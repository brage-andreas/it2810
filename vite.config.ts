import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const apiOriginUrl = env.VITE_API_ORIGIN_URL;

  if (!apiOriginUrl) {
    throw new Error("Missing VITE_API_ORIGIN_URL in environment variables.");
  }

  return {
    base: "/project2/",
    build: {
      emptyOutDir: true,
      outDir: "../../dist/web",
    },
    envDir: "../../",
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
          target: apiOriginUrl,
        },
      },
    },
  };
});

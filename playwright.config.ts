import { defineConfig } from "@playwright/test";
import { CLIENT_ORIGIN_URL } from "./src/api/env.ts";

const TEST_DATABASE_URL = process.env.TEST_DATABASE_URL;

if (!TEST_DATABASE_URL) {
  throw new Error("TEST_DATABASE_URL is not set in environment variables");
}

export default defineConfig({
  globalSetup: "./e2e/global-setup.ts",
  testDir: "./e2e/tests",
  use: {
    baseURL: CLIENT_ORIGIN_URL,
  },
  webServer: {
    command: "npm run dev",
    env: {
      ...process.env,
      DATABASE_URL: TEST_DATABASE_URL,
    },
    reuseExistingServer: !process.env.CI,
    url: CLIENT_ORIGIN_URL,
  },
});

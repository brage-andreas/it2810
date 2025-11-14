import { execSync } from "node:child_process";

function globalSetup() {
  const testDatabaseUrl = process.env.TEST_DATABASE_URL;

  if (!testDatabaseUrl) {
    throw new Error("TEST_DATABASE_URL is not set in environment variables");
  }

  const allowedHosts = new Set(["127.0.0.1", "localhost"]);

  if (
    ![...allowedHosts].some((host) => {
      return testDatabaseUrl.includes(host);
    })
  ) {
    throw new Error("Tests tried to run against a non-local database. Aborting");
  }

  console.log("Resetting test database...");

  execSync("npm run migrate:reset-force", {
    env: { ...process.env, DATABASE_URL: testDatabaseUrl },
    stdio: "inherit",
  });
}

export default globalSetup;

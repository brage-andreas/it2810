import { execSync } from "node:child_process";

const ALLOWED_HOSTS = new Set(["127.0.0.1", "localhost"]);

function globalSetup() {
  if (!process.env.TEST_DATABASE_URL) {
    throw new Error("TEST_DATABASE_URL is not set in environment variables");
  }

  if (!URL.canParse(process.env.TEST_DATABASE_URL)) {
    throw new Error("Invalid TEST_DATABASE_URL set in environment variables");
  }

  const testDatabaseUrl = new URL(process.env.TEST_DATABASE_URL);

  if (!ALLOWED_HOSTS.has(testDatabaseUrl.hostname)) {
    throw new Error("Tests tried to run against a non-local database. Aborting");
  }

  process.stdout.write("Resetting test database...  ");

  // Start every round of e2e tests with a clear database with seeded data to avoid using tainted data from previous runs
  execSync("npm run migrate:reset-force-with-fixtures", {
    env: { ...process.env, DATABASE_URL: testDatabaseUrl.toString() },
    stdio: "inherit",
  });

  console.log("Done");
}

export default globalSetup;

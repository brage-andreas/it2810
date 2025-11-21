import dotenv from "dotenv";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

dotenv.config({
  override: false,
  path: ".env",
  quiet: true,
});

// Use .env.production in prod
if (process.env.NODE_ENV === "production") {
  dotenv.config({
    override: true,
    path: ".env.production",
    quiet: true,
  });
}

assert(process.env.DATABASE_URL, "Missing DATABASE_URL in environment variables.");
assert(process.env.CLIENT_ORIGIN_URL, "Missing CLIENT_ORIGIN_URL in environment variables.");
assert(process.env.JWT_SECRET, "Missing JWT_SECRET in environment variables.");
assert(process.env.SPOTIFY_CLIENT_ID, "Missing SPOTIFY_CLIENT_ID in environment variables.");
assert(process.env.SPOTIFY_CLIENT_SECRET, "Missing SPOTIFY_CLIENT_SECRET in environment variables.");
assert(process.env.VITE_API_ORIGIN_URL, "Missing VITE_API_ORIGIN_URL in environment variables.");

const API_ORIGIN_URL = process.env.VITE_API_ORIGIN_URL;
const CLIENT_ORIGIN_URL = process.env.CLIENT_ORIGIN_URL;
const DATABASE_URL = process.env.DATABASE_URL;
const JWT_SECRET = process.env.JWT_SECRET.trim();
const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

export {
  //
  API_ORIGIN_URL,
  CLIENT_ORIGIN_URL,
  DATABASE_URL,
  JWT_SECRET,
  SPOTIFY_CLIENT_ID,
  SPOTIFY_CLIENT_SECRET,
};

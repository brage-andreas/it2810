import "dotenv/config";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

assert(process.env.SPOTIFY_CLIENT_ID, "Missing SPOTIFY_CLIENT_ID in environment variables.");
assert(process.env.SPOTIFY_CLIENT_SECRET, "Missing SPOTIFY_CLIENT_SECRET in environment variables.");
assert(process.env.JWT_SECRET, "Missing JWT_SECRET in environment variables.");
assert(process.env.CLIENT_ORIGIN_URL, "Missing CLIENT_ORIGIN_URL in environment variables.");

const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const JWT_SECRET = process.env.JWT_SECRET.trim();
const CLIENT_ORIGIN_URL = process.env.CLIENT_ORIGIN_URL;

export {
  //
  CLIENT_ORIGIN_URL,
  JWT_SECRET,
  SPOTIFY_CLIENT_ID,
  SPOTIFY_CLIENT_SECRET,
};

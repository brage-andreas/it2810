import "dotenv/config";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

assert(process.env.SPOTIFY_CLIENT_ID, "Missing SPOTIFY_CLIENT_ID in environment variables.");
assert(process.env.SPOTIFY_CLIENT_SECRET, "Missing SPOTIFY_CLIENT_SECRET in environment variables.");

const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

export {
  SPOTIFY_CLIENT_ID, //
  SPOTIFY_CLIENT_SECRET,
};

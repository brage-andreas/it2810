import { faker } from "@faker-js/faker";
import { type SongId, SongIdSchema, type Username } from "../../types/id.ts";
import { ArtistSchema } from "../../modules/artist/artist-types.ts";
import { createContext } from "../../modules/core.ts";
import { getFavoriteFixtures } from "./favorites.ts";
import { getReviewFixtures } from "./review.ts";
import { getUserFixtures } from "./user.ts";
import { songFixtures } from "./song.ts";

// This file takes fixture data (statically created) and seeds it into the database.
// We have static song and artist data from our fixtures, and we generate user and review data dynamically.
// We have put in effort to make everything plausible and as realistic as possible.

const MAX_REVIEWS_PER_SONG = 777;

const context = await createContext();

const now = new Date();
const arbitraryPastDate = new Date("2025-01-05T00:00:00Z");

// Seed users -----
const usernames: Array<Username> = [];
const userFixtures = getUserFixtures(MAX_REVIEWS_PER_SONG);

const userCalls = userFixtures.map(async (data) => {
  const createdAt = faker.date.between({ from: arbitraryPastDate, to: now });
  usernames.push(data.username);

  return context.service.user.create("password", data, createdAt);
});

process.stdout.write(`\nSeeding database with fixture data for ${userCalls.length} users. This can take a while...  `);
await Promise.all(userCalls);
console.log("Done.");

// Seed songs and artists -----
const released = new Map<SongId, Date>();
const songIds: Array<SongId> = [];

const songCalls = songFixtures.map(async (data) => {
  const { artists: unparsedArtists, id: unparsedId, ...song } = data;

  const id = SongIdSchema.parse(unparsedId);

  if (released.has(id)) {
    console.log(`Skipping duplicate song ID in fixtures: ${id}`);

    return null;
  }

  const artists = ArtistSchema.array().parse(unparsedArtists);

  released.set(id, new Date(song.releasedAt));
  songIds.push(id);

  const songWithUser = {
    ...song,
    createdBy: userFixtures[faker.number.int({ max: userFixtures.length - 1, min: 0 })].username,
  };

  return context.service.song.create(id, artists, songWithUser);
});

process.stdout.write(`\nSeeding database with fixture data for (up to) ${songCalls.length} songs...  `);
await Promise.allSettled(songCalls);
console.log("Done.");

// Seed reviews -----
const reviewFixtures = getReviewFixtures(songIds, MAX_REVIEWS_PER_SONG);
const reviewFixturesArray = [...reviewFixtures.entries()];

const index = new Map<SongId, number>();

const reviewInput = reviewFixturesArray.flatMap(([songId, reviews]) => {
  const songReleasedAt = released.get(songId) ?? arbitraryPastDate.toISOString();

  return reviews.map((data) => {
    const i = index.get(songId) ?? 0;
    const username = userFixtures[i].username;
    index.set(songId, i + 1);

    let createdAt = now;

    if (songReleasedAt <= now) {
      createdAt = faker.date.between({ from: songReleasedAt, to: now });
    }

    return {
      createdAt,
      data,
      songId,
      username,
    };
  });
});

process.stdout.write(`\nSeeding database with fixture data for ${reviewInput.length} reviews...  `);
await context.service.review.createMany(reviewInput);
console.log("Done.");

// Seed favorites -----
const favorites = getFavoriteFixtures(usernames, songIds);
const favoriteCalls = [];

for (const [username, favoriteSongIds] of favorites.entries()) {
  for (const songId of favoriteSongIds) {
    favoriteCalls.push(context.service.user.setSongFavorite(username, songId, true));
  }
}

process.stdout.write(`\nSeeding database with fixture data for ${favoriteCalls.length} favorites...  `);
await Promise.all(favoriteCalls);
console.log("Done.");

console.log("\nFixtures completed.");

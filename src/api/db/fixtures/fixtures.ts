import { faker } from "@faker-js/faker";
import { ArtistSchema } from "../../modules/artist/artist-types.ts";
import { type SongId, SongIdSchema } from "../../types/id.ts";
import { createContext } from "../../modules/core.ts";
import { getReviewFixtures } from "./review.ts";
import { getUserFixtures } from "./user.ts";
import { songFixtures } from "./song.ts";

// This file takes fixture data (statically created) and seeds it into the database.
// We have static song and artist data from our fixtures, and we generate user and review data dynamically.
// We have put in effort to make everything plausible and as realistic as possible.

const context = await createContext();

const now = new Date();
const arbitraryPastDate = new Date("2025-01-05T00:00:00Z");

// Seed users -----
const userFixtures = getUserFixtures(50);

const userCalls = userFixtures.map(async (data) => {
  const createdAt = faker.date.between({ from: arbitraryPastDate, to: now });

  return context.service.user.create("password", data, createdAt);
});

process.stdout.write(`Seeding database with fixture data for ${userCalls.length} users...  `);
await Promise.all(userCalls);
console.log("Done.");

// Seed songs and artists -----
const released = new Map<SongId, Date>();
const songIds: Array<SongId> = [];

const songCalls = songFixtures.map(async (data) => {
  const { artists: unparsedArtists, id: unparsedId, ...song } = data;

  const id = SongIdSchema.parse(unparsedId);
  const artists = ArtistSchema.array().parse(unparsedArtists);

  released.set(id, new Date(song.releasedAt));
  songIds.push(id);

  const songWithUser = {
    ...song,
    createdBy: userFixtures[faker.number.int({ max: userFixtures.length - 1, min: 0 })].username,
  };

  return context.service.song.create(id, artists, songWithUser);
});

process.stdout.write(`Seeding database with fixture data for ${songCalls.length} songs...  `);
await Promise.all(songCalls);
console.log("Done.");

// Seed reviews -----
const reviewFixtures = getReviewFixtures(songIds);
const reviewFixturesArray = [...reviewFixtures.entries()];

const index = new Map<SongId, number>();

const reviewCalls = reviewFixturesArray.flatMap(([songId, reviews]) => {
  const songReleasedAt = released.get(songId) ?? arbitraryPastDate.toISOString();

  return reviews.map(async (review) => {
    const i = index.get(songId) ?? 0;
    const username = userFixtures[i].username;
    index.set(songId, i + 1);

    let createdAt = now;

    if (songReleasedAt <= now) {
      createdAt = faker.date.between({ from: songReleasedAt, to: now });
    }

    return context.service.review.create(songId, username, review, createdAt);
  });
});

process.stdout.write(`Seeding database with fixture data for ${reviewCalls.length} reviews...  `);
await Promise.all(reviewCalls);
console.log("Done.");

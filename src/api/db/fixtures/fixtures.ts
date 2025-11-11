import { ArtistSchema } from "../../modules/artist/artist-types.ts";
import { type SongId, SongIdSchema } from "../../types/id.ts";
import { createContext } from "../../modules/core.ts";
import { getReviewFixtures } from "./review.ts";
import { getUserFixtures } from "./user.ts";
import { songFixtures } from "./song.ts";

const context = await createContext();

const songIds: Array<SongId> = [];

const songCalls = songFixtures.map(async (data) => {
  const { artists: unparsedArtists, id: unparsedId, ...song } = data;

  const id = SongIdSchema.parse(unparsedId);
  const artists = ArtistSchema.array().parse(unparsedArtists);

  songIds.push(id);

  return context.service.song.create(id, artists, song);
});

process.stdout.write(`Seeding database with fixture data for ${songCalls.length} songs...  `);
await Promise.all(songCalls);
console.log("Done.");

const reviewFixtures = getReviewFixtures(songIds);
const reviewFixturesArray = [...reviewFixtures.entries()];

const userFixtures = getUserFixtures(50);

const userCalls = userFixtures.map(async (data) => {
  return context.service.user.create("password", data);
});

process.stdout.write(`Seeding database with fixture data for ${userCalls.length} users...  `);
await Promise.all(userCalls);
console.log("Done.");

const index = new Map<SongId, number>();

const reviewCalls = reviewFixturesArray.flatMap(([songId, reviews]) => {
  return reviews.map(async (review) => {
    const ind = index.get(songId) ?? 0;
    index.set(songId, ind + 1);

    return context.service.review.create(songId, userFixtures[ind].username, review);
  });
});

process.stdout.write(`Seeding database with fixture data for ${reviewCalls.length} reviews...  `);
await Promise.all(reviewCalls);
console.log("Done.");

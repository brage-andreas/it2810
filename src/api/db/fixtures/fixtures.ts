import { createContext } from "../../modules/core.ts";
import { reviewFixtures } from "./review-data.ts";
import { songFixtures } from "./song-data.ts";

const context = createContext();

const songCalls = songFixtures.map(async ({ artists, id, ...song }) => {
  return context.service.song.create(id, artists, song);
});

const reviewCalls = reviewFixtures.map(async ({ songId, ...review }) => {
  return context.service.review.create(songId, review);
});

process.stdout.write("Seeding database with fixture data...  ");

await Promise.all([...songCalls, ...reviewCalls]);

console.log("Done.");

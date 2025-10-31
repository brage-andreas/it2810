import { type SongId, SongIdSchema } from "../../modules/song/song-types.ts";
import { ArtistSchema } from "../../modules/artist/artist-types.ts";
import { createContext } from "../../modules/core.ts";
import { getReviewFixtures } from "./review.ts";
import { songFixtures } from "./song.ts";

const context = createContext();

const songIds: Array<SongId> = [];

const songCalls = songFixtures.map(async (data) => {
  const { artists: unparsedArtists, id: unparsedId, ...song } = data;

  const id = SongIdSchema.parse(unparsedId);
  const artists = ArtistSchema.array().parse(unparsedArtists);

  songIds.push(id);

  return context.service.song.create(id, artists, song);
});

process.stdout.write("Seeding database with fixture data for songs...  ");
await Promise.all(songCalls);
console.log("Done.");

const reviewFixtures = getReviewFixtures(songIds);
const reviewFixturesArray = [...reviewFixtures.entries()];

const reviewCalls = reviewFixturesArray.flatMap(([songId, reviews]) => {
  return reviews.map(async (review) => {
    return context.service.review.create(songId, review);
  });
});

process.stdout.write("Seeding database with fixture data for reviews...  ");
await Promise.all(reviewCalls);
console.log("Done.");

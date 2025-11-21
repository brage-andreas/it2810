import { faker } from "@faker-js/faker";
import { type ReviewWrite } from "../../modules/review/review-types.ts";
import { type SongId } from "../../types/id.ts";

// This is very overengineered for what it is, but it will assign a song a random quality and then with a random amount
// of noise generate reviews that generally reflect that quality. This makes it so the songs feel more realistic in
// terms of reviews where a song is very very unlikely to have both 1 and 5 star reviews.

const QUALITY_BUCKETS = [
  {
    label: "VeryPositive",
    max: 5,
    min: 4.6,
    weight: 0.1, // 10% of songs
  },
  {
    label: "Positive",
    max: 4.6,
    min: 4.2,
    weight: 0.2, // 20% of songs
  },
  {
    label: "MostlyPositive",
    max: 4.2,
    min: 3.8,
    weight: 0.2, // 20% of songs
  },
  {
    label: "Mixed",
    max: 3.8,
    min: 2.6,
    weight: 0.15, // 15% of songs
  },
  {
    label: "MostlyNegative",
    max: 2.6,
    min: 2.2,
    weight: 0.1, // 10% of songs
  },
  {
    label: "Negative",
    max: 2.2,
    min: 1.6,
    weight: 0.15, // 15% of songs
  },
  {
    label: "VeryNegative",
    max: 1.6,
    min: 1,
    weight: 0.1, // 10% of songs
  },
] as const;

// Number of stars of variation/noise
const NOISE = {
  HIGH: 1.2,
  LOW: 0.4,
  MEDIUM: 0.8,
};

const pickBucket = () => {
  const randomNumber = Math.random();
  let accumulatedWeight = 0;

  for (const bucket of QUALITY_BUCKETS) {
    accumulatedWeight += bucket.weight;

    if (randomNumber <= accumulatedWeight) {
      return bucket;
    }
  }

  return QUALITY_BUCKETS[3];
};

const getNoise = () => {
  const randomNumber = Math.random();

  if (randomNumber < 0.1) {
    return NOISE.HIGH;
  }

  if (randomNumber < 0.4) {
    return NOISE.MEDIUM;
  }

  return NOISE.LOW;
};

// Defines whether a song is generally liked, neutral, or disliked.
const getSongQuality = () => {
  const bucket = pickBucket();

  return bucket.min + Math.random() * (bucket.max - bucket.min); // in stars
};

const getRating = (quality: number): number => {
  const jitter = (Math.random() * 2 - 1) * getNoise();
  let score = quality + jitter;

  score = Math.min(5, Math.max(1, score));

  return Math.round(score);
};

const getReviewCount = (maxReviewsPerSong: number) => {
  const randomNumber = Math.random();

  if (randomNumber < 0.05) {
    return 0;
  }

  if (randomNumber < 0.1) {
    return 1;
  }

  const minimum = Math.min(4, maxReviewsPerSong);

  return Math.floor(Math.random() * (maxReviewsPerSong - minimum)) + minimum;
};

export const getReviewFixtures = (
  songIds: Array<SongId>,
  maxReviewsPerSong: number
): Map<SongId, Array<ReviewWrite>> => {
  const result = new Map<SongId, Array<ReviewWrite>>();

  for (const songId of songIds) {
    const reviewCount = getReviewCount(maxReviewsPerSong);
    const songBias = getSongQuality();

    const reviews = Array.from({ length: reviewCount }, () => {
      return {
        rating: getRating(songBias),
        text: faker.lorem.sentences({ max: 4, min: 1 }),
      };
    });

    result.set(songId, reviews);
  }

  return result;
};

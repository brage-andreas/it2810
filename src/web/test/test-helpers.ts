import { faker } from "@faker-js/faker";
import { type LeaderboardUserFragment } from "../types/client-graphql-types.ts";

export const makeTestArtist = (overrides = {}) => {
  return {
    averageRating: 4.5,
    createdAt: new Date().toISOString(),
    genres: ["pop"],
    id: "1",
    imageUrl: "https://example.com/artist.jpg",
    name: "Test Artist",
    popularity: 75,
    songCount: 4,
    ...overrides,
  };
};

export function createMockLeaderboardUser(
  input: Partial<LeaderboardUserFragment> = {},
  reviewCount: number
): LeaderboardUserFragment {
  return {
    avatarUri: faker.image.avatar(),
    createdAt: new Date().toISOString(),
    displayName: faker.string.uuid(),
    reviews: Array.from({ length: reviewCount }, () => {
      return {
        id: faker.string.uuid(),
      };
    }),
    username: faker.string.uuid(),
    ...input,
  };
}

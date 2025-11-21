import { type DeepMockProxy, mockDeep } from "vitest-mock-extended";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { ApolloServer } from "@apollo/server";
import { faker } from "@faker-js/faker";
import { ArtistIdSchema, ReviewIdSchema, SongIdSchema, UsernameSchema } from "../../types/id.ts";
import { type ArtistRepository } from "../../modules/artist/artist-repository.ts";
import { type ReviewRepository } from "../../modules/review/review-repository.ts";
import { type SongRepository } from "../../modules/song/song-repository.ts";
import { type UserRepository } from "../../modules/user/user-repository.ts";
import { type Artist } from "../../modules/artist/artist-types.ts";
import { type Review } from "../../modules/review/review-types.ts";
import { type Song } from "../../modules/song/song-types.ts";
import { resolvers } from "../../graphql/resolvers.ts";
import { typeDefs } from "../../graphql/type-defs.ts";

export interface MockRepos {
  artist: DeepMockProxy<ArtistRepository>;
  review: DeepMockProxy<ReviewRepository>;
  song: DeepMockProxy<SongRepository>;
  user: DeepMockProxy<UserRepository>;
}

export function makeArtist(input: Partial<Artist> = {}): Artist {
  return {
    createdAt: faker.date.recent().toISOString(),
    genres: faker.music.genre().split(", "),
    id: ArtistIdSchema.parse(faker.string.uuid()),
    imageUrl: faker.internet.url(),
    name: faker.person.fullName(),
    popularity: faker.number.int({ max: 100, min: 0 }),
    ...input,
  };
}

export function makeRepos(): MockRepos {
  return {
    artist: mockDeep<ArtistRepository>(),
    review: mockDeep<ReviewRepository>(),
    song: mockDeep<SongRepository>(),
    user: mockDeep<UserRepository>(),
  };
}

export function makeReview(input?: Partial<Review>): Review {
  return {
    createdAt: faker.date.recent().toISOString(),
    id: ReviewIdSchema.parse(faker.string.uuid()),
    rating: faker.number.int({ max: 5, min: 1 }),
    songId: SongIdSchema.parse(faker.string.alphanumeric(22)),
    text: faker.lorem.sentences(2),
    username: UsernameSchema.parse(faker.string.uuid()),
    ...input,
  };
}

export function makeServer() {
  const schema = makeExecutableSchema({ resolvers, typeDefs });

  return new ApolloServer({ schema });
}

export function makeSong(input: Partial<Song> = {}): Song {
  return {
    artists: [],
    createdAt: faker.date.recent().toISOString(),
    createdBy: UsernameSchema.parse(faker.string.uuid()),
    id: SongIdSchema.parse(faker.string.alphanumeric(22)),
    imageUrl: faker.internet.url(),
    popularity: faker.number.int({ max: 100, min: 0 }),
    previewUrl: faker.internet.url(),
    releasedAt: faker.date.past().toISOString(),
    title: faker.lorem.words(3),
    ...input,
  };
}

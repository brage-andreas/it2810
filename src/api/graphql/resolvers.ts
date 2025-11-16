import * as SpotifyResolverData from "../modules/spotify/spotify-resolver.ts";
import * as ReviewResolverData from "../modules/review/review-resolver.ts";
import * as ArtistResolverData from "../modules/artist/artist-resolver.ts";
import * as SongResolverData from "../modules/song/song-resolver.ts";
import * as UserResolverData from "../modules/user/user-resolver.ts";
import { type Resolvers } from "../types/resolver-graphql-types.ts";

// If you are not familiar with TypeScript, this might be confusing
// The goal of this file is to combine all resolvers from different modules into a single resolver object
// This is to make sure we don't override Mutation and Query for each resolver
// See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax#spread_in_object_literals

const { Mutation: ReviewMutation, Query: ReviewQuery, ...ReviewResolver } = ReviewResolverData;
const { Mutation: SongMutation, Query: SongQuery, ...SongResolver } = SongResolverData;
const { Query: SpotifyTrackQuery, ...SpotifyTrackResolver } = SpotifyResolverData;
const { Query: ArtistQuery, ...ArtistResolver } = ArtistResolverData;
const { Mutation: UserMutation, Query: UserQuery, ...UserResolver } = UserResolverData;

export const resolvers: Resolvers = {
  Mutation: {
    ...ReviewMutation,
    ...SongMutation,
    ...UserMutation,
  },
  Query: {
    ...ArtistQuery,
    ...ReviewQuery,
    ...SongQuery,
    ...SpotifyTrackQuery,
    ...UserQuery,
  },
  ...ArtistResolver,
  ...ReviewResolver,
  ...SongResolver,
  ...SpotifyTrackResolver,
  ...UserResolver,
} as const;

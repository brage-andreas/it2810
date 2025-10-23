import * as SpotifyResolverData from "./spotify/spotify-resolver.ts";
import * as ReviewResolverData from "./review/review-resolver.ts";
import * as SongResolverData from "./song/song-resolver.ts";
import { type Resolvers } from "../../types/resolvers.ts";

// If you are not familiar with TypeScript, this might be confusing
// The goal of this file is to combine all resolvers from different modules into a single resolver object
// This is to make sure we don't override any resolvers with the same name (like Query and Mutation)
// See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax#spread_in_object_literals

const { Mutation: ReviewMutation, Query: ReviewQuery, ...ReviewResolver } = ReviewResolverData;
const { Mutation: SongMutation, Query: SongQuery, ...SongResolver } = SongResolverData;
const { Query: SpotifyTrackQuery, ...SpotifyTrackResolver } = SpotifyResolverData;

export const resolvers: Resolvers = {
  Mutation: {
    ...ReviewMutation,
    ...SongMutation,
  },
  Query: {
    ...ReviewQuery,
    ...SongQuery,
    ...SpotifyTrackQuery,
  },
  ...ReviewResolver,
  ...SongResolver,
  ...SpotifyTrackResolver,
} as const;

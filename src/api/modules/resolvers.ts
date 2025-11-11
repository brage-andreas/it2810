import * as SpotifyResolverData from "./spotify/spotify-resolver.ts";
import * as ReviewResolverData from "./review/review-resolver.ts";
import * as ArtistResolverData from "./artist/artist-resolver.ts";
import * as SongResolverData from "./song/song-resolver.ts";
import * as UserResolverData from "./user/user-resolver.ts";
import { type Resolvers } from "../../types/resolvers.ts";

// If you are not familiar with TypeScript, this might be confusing
// The goal of this file is to combine all resolvers from different modules into a single resolver object
// This is to make sure we don't override any resolvers with the same name (like Query and Mutation)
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

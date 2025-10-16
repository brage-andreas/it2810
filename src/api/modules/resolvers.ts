import * as SpotifyResolverData from "./spotify/spotify-resolver.ts";
import * as ReviewResolverData from "./review/review-resolver.ts";
import * as SongResolverData from "./song/song-resolver.ts";

const { Mutation: ReviewMutation, Query: ReviewQuery, ...ReviewResolver } = ReviewResolverData;
const { Query: SpotifyTrackQuery, ...SpotifyTrackResolver } = SpotifyResolverData;
const { Mutation: SongMutation, Query: SongQuery, ...SongResolver } = SongResolverData;

export const resolvers = {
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

import * as SpotifyResolverData from "./spotify/spotify-resolver.ts";
import * as ReviewResolverData from "./review/review-resolver.ts";
import * as SongResolverData from "./song/song-resolver.ts";

// TODO: Uncomment when mutations are added
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Mutation: ReviewMutation, Query: ReviewQuery, ...ReviewResolver } = ReviewResolverData;
const { Query: SpotifyTrackQuery, ...SpotifyTrackResolver } = SpotifyResolverData;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Mutation: SongMutation, Query: SongQuery, ...SongResolver } = SongResolverData;

export const resolvers = {
  /*
  TODO: Uncomment when mutations are added
  Mutation: {
    ...ReviewMutation,
    ...SongMutation,
  },
  */
  Query: {
    ...ReviewQuery,
    ...SongQuery,
    ...SpotifyTrackQuery,
  },
  ...ReviewResolver,
  ...SongResolver,
  ...SpotifyTrackResolver,
} as const;

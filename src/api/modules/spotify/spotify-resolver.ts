import { type Resolvers } from "../../types/resolver-graphql-types.ts";
import { SpotifyTrackUrlSchema } from "./spotify-types.ts";

export const Query: Resolvers["Query"] = {
  async spotifyTrack(_, input, ctx) {
    const trackUrl = SpotifyTrackUrlSchema.parse(input.trackUrl);

    const track = await ctx.service.spotify.getByTrackUrl(trackUrl);

    return track;
  },
};

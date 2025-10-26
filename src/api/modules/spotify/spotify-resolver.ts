import { type Resolvers } from "../../../types/resolvers.ts";
import { SpotifyTrackUrlSchema } from "./spotify-types.ts";

export const Query: Resolvers["Query"] = {
  async spotifyTrack(_, input, ctx) {
    const trackUrl = SpotifyTrackUrlSchema.parse(input.trackUrl);

    return await ctx.service.spotify.getByTrackUrl(trackUrl);
  },
};

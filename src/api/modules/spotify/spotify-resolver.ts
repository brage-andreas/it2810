import { type Resolvers } from "../../../types/resolvers.ts";
import { type Ctx } from "../core.ts";

export const Query: Resolvers["Query"] = {
  async spotifyTrack(_: unknown, { trackUrl }: { trackUrl: string }, ctx: Ctx) {
    return await ctx.service.spotify.getByTrackUrl(trackUrl);
  },
};

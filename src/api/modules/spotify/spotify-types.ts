import z from "zod";
import { SongIdSchema } from "../song/song-types.ts";

// https://open.spotify.com/track/xxxxxxxxxxxxxxxxxxxxxx
// https://open.spotify.com/track/xxxxxxxxxxxxxxxxxxxxxx?si=xxxxxxxxxxxxxxxx
export const SpotifyTrackUrlSchema = z
  .url()
  .refine((url) => {
    try {
      const parsed = new URL(url);

      if (parsed.hostname !== "open.spotify.com" || !parsed.pathname.startsWith("/track/")) {
        return false;
      }

      const id = parsed.pathname.split("/")[2];

      SongIdSchema.parse(id);

      return true;
    } catch {
      return false;
    }
  }, "Invalid Spotify track URL")
  .brand<"SpotifyTrackUrl">();

export type SpotifyTrackUrl = z.infer<typeof SpotifyTrackUrlSchema>;

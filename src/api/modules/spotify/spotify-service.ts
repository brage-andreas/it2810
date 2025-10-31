import { SpotifyApi } from "@spotify/web-api-ts-sdk";
import { type SpotifyTrackUrl, SpotifyTrackUrlSchema } from "./spotify-types.ts";
import { type Song, SongIdSchema, SongSchema } from "../song/song-types.ts";
import { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } from "../../../env.ts";
import { ArtistIdSchema, ArtistSchema } from "../artist/artist-types.ts";
import { ValidationFailedError } from "../error.ts";

export interface SpotifyService {
  getByTrackUrl: (trackUrl: SpotifyTrackUrl) => Promise<null | Song>;
}

function extractTrackId(input: string): string {
  const parsedInput = SpotifyTrackUrlSchema.parse(input);
  const url = new URL(parsedInput);

  // Because of the validation above, this is not as risky as it looks
  const trackId = url.pathname.split("/")[2];

  if (!trackId) {
    throw new ValidationFailedError("Could not extract track ID from URL");
  }

  return trackId;
}

function getLargestImage(images?: Array<{ height: number; url: string; width: number }>) {
  if (!images?.length) {
    return null;
  }

  return (
    // eslint-disable-next-line unicorn/no-array-sort
    [...images].sort((a, b) => {
      return b.height * b.width - a.height * a.width;
    })[0]?.url ?? null
  );
}

const spotify = SpotifyApi.withClientCredentials(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET);

export const getSpotifyService = (): SpotifyService => {
  return {
    getByTrackUrl: async (trackUrl) => {
      const trackId = extractTrackId(trackUrl);

      const track = await spotify.tracks.get(trackId);

      const signedTrackId = SongIdSchema.parse(track.id);
      const date = new Date(track.album.release_date).toISOString();

      const thumbnailUrl = getLargestImage(track.album.images);

      const spotifyArtists = await spotify.artists.get(
        track.artists.map((artist) => {
          return artist.id;
        })
      );

      const artists = spotifyArtists.map((artist) => {
        const imageUrl = getLargestImage(artist.images);
        const id = ArtistIdSchema.parse(artist.id);

        return ArtistSchema.parse({
          id,
          imageUrl,
          name: artist.name,
        });
      });

      return SongSchema.parse({
        artists,
        audioPreviewUrl: track.preview_url,
        date,
        embedUrl: `https://open.spotify.com/embed/track/${signedTrackId}`,
        id: signedTrackId,
        thumbnailUrl,
        title: track.name,
      });
    },
  };
};

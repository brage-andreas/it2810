import { SpotifyApi, type Artist as SpotifyArtist, type Track } from "@spotify/web-api-ts-sdk";
import { type SpotifyTrackUrl, SpotifyTrackUrlSchema } from "./spotify-types.ts";
import { type SongPreview, SongPreviewSchema } from "../song/song-types.ts";
import { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } from "../../env.ts";
import { ArtistIdSchema, SongIdSchema } from "../../types/id.ts";
import { ArtistSchema } from "../artist/artist-types.ts";
import { ValidationFailedError } from "../error.ts";

export interface SpotifyService {
  getByTrackUrl: (trackUrl: SpotifyTrackUrl) => Promise<null | SongPreview>;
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

export const mapSpotifyTrackToSong = (spotifyTrack: Track, spotifyArtists: Array<SpotifyArtist>): SongPreview => {
  const id = SongIdSchema.parse(spotifyTrack.id);
  const releasedAt = new Date(spotifyTrack.album.release_date).toISOString();
  const imageUrl = getLargestImage(spotifyTrack.album.images);

  const createdAt = new Date().toISOString();

  const artists = spotifyArtists.map((artist) => {
    const imageUrl = getLargestImage(artist.images);
    const id = ArtistIdSchema.parse(artist.id);

    return ArtistSchema.parse({
      createdAt,
      genres: artist.genres,
      id,
      imageUrl,
      name: artist.name,
      popularity: artist.popularity,
    });
  });

  return SongPreviewSchema.parse({
    artists,
    createdAt,
    id,
    imageUrl,
    popularity: spotifyTrack.popularity,
    previewUrl: spotifyTrack.preview_url,
    releasedAt,
    title: spotifyTrack.name,
  });
};

const spotify = SpotifyApi.withClientCredentials(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET);

export const getSpotifyService = (): SpotifyService => {
  return {
    getByTrackUrl: async (trackUrl) => {
      const trackId = extractTrackId(trackUrl);

      const track = await spotify.tracks.get(trackId);

      const spotifyArtists = await spotify.artists.get(
        track.artists.map((artist) => {
          return artist.id;
        })
      );

      return mapSpotifyTrackToSong(track, spotifyArtists);
    },
  };
};

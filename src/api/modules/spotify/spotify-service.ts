import { type EmbedNextData, EmbedNextDataSchema, type SpotifyTrackUrl } from "./spotify-types.ts";
import { InternalServerError, ValidationFailedError } from "../error.ts";
import { type Song, SongSchema } from "../song/song-types.ts";

const NEXT_DATA_REGEX = /<script id="__NEXT_DATA__"[^>]*>(?<data>[\s\S]*?)<\/script>/;
const TRACK_URI_ID_REGEX = /(?:track\/|spotify:track:)(?<id>[A-Za-z0-9]{22})/;
const ARTIST_URI_ID_REGEX = /(?:artist\/|spotify:artist:)(?<id>[A-Za-z0-9]{22})/;

export interface SpotifyService {
  getByTrackUrl: (trackUrl: SpotifyTrackUrl) => Promise<null | Song>;
}

function extractTrackId(input: string): string {
  const match = TRACK_URI_ID_REGEX.exec(input);

  if (!match?.groups?.id) {
    throw new ValidationFailedError("Could not parse Spotify track id from input");
  }

  return match.groups.id;
}

function getLargestImage(images?: Array<{ maxHeight: number; maxWidth: number; url: string }>) {
  if (!images?.length) {
    return null;
  }

  return (
    // eslint-disable-next-line unicorn/no-array-sort
    [...images].sort((a, b) => {
      return b.maxHeight * b.maxWidth - a.maxHeight * a.maxWidth;
    })[0]?.url ?? null
  );
}

function parseNextData(html: string): EmbedNextData {
  const match = NEXT_DATA_REGEX.exec(html);

  if (!match?.groups?.data) {
    throw new ValidationFailedError("__NEXT_DATA__ not found");
  }

  const json = JSON.parse(match.groups.data);

  return EmbedNextDataSchema.parse(json);
}

function parseSpotifyTrack(html: string, embedUrl: string) {
  const next = parseNextData(html);
  const data = next.props.pageProps.state.data.entity;

  const title = data.title ?? data.name ?? null;

  const audioPreviewUrl = data.audioPreview?.url ?? null;
  const thumbnailUrl = getLargestImage(data.visualIdentity?.image);

  const artists = data.artists.map((artist) => {
    const id = ARTIST_URI_ID_REGEX.exec(artist.uri)?.[1] ?? null;

    return { id, name: artist.name };
  });

  return SongSchema.parse({
    artists,
    audioPreviewUrl,
    date: data.releaseDate?.isoString,
    embedUrl,
    id: data.id,
    thumbnailUrl,
    title,
  });
}

export const getSpotifyService = (): SpotifyService => {
  return {
    getByTrackUrl: async (trackUrl) => {
      const id = extractTrackId(trackUrl);
      const embedUrl = `https://open.spotify.com/embed/track/${id}`;

      const res = await fetch(embedUrl, {
        headers: {
          "Accept-Language": "en",
          "User-Agent": "Mozilla/5.0",
        },
        redirect: "follow",
      });

      if (res.status === 404) {
        return null;
      }

      if (!res.ok) {
        throw new InternalServerError(`Spotify request failed with status ${res.status}`);
      }

      return parseSpotifyTrack(await res.text(), embedUrl);
    },
  };
};

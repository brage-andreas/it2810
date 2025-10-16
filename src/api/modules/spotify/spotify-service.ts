import { type EmbedNextData, EmbedNextDataSchema, type SpotifyTrack, SpotifyTrackSchema } from "./spotify-types.ts";

const NEXT_DATA_REGEX = /<script id="__NEXT_DATA__"[^>]*>(?<data>[\s\S]*?)<\/script>/;
const TRACK_URI_ID_REGEX = /(?:track\/|spotify:track:)(?<id>[A-Za-z0-9]{22})/;
const ARTIST_URI_ID_REGEX = /(?:artist\/|spotify:artist:)(?<id>[A-Za-z0-9]{22})/;

export interface SpotifyService {
  getByTrackUrl: (trackUrl: string) => Promise<null | SpotifyTrack>;
}

function extractTrackId(input: string): string {
  const match = TRACK_URI_ID_REGEX.exec(input);

  if (!match?.groups?.id) {
    throw new Error("Could not parse Spotify track id from input");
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
    throw new Error("__NEXT_DATA__ not found");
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
  const date = data.releaseDate?.isoString ?? null;

  const artists = data.artists.map((artist) => {
    const id = ARTIST_URI_ID_REGEX.exec(artist.uri)?.[1] ?? null;

    return { id, name: artist.name };
  });

  return SpotifyTrackSchema.parse({
    artists,
    audioPreviewUrl,
    date: date ? new Date(date) : null,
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

      if (!res.ok) {
        return null;
      }

      return parseSpotifyTrack(await res.text(), embedUrl);
    },
  };
};

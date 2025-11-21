import { SpotifyApi } from "@spotify/web-api-ts-sdk";
import fs from "node:fs/promises";
import z from "zod";
import { mapSpotifyTrackToSong } from "../src/api/modules/spotify/spotify-service.ts";
import { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } from "../src/api/env.ts";
import { type SongPreview } from "../src/api/modules/song/song-types.ts";

// https://open.spotify.com/playlist/2NaHU43dwBsMBaSOAf8rv7
const PLAYLIST_ID = "2NaHU43dwBsMBaSOAf8rv7";
const OUTPUT_URL = new URL("songs.json", import.meta.url);
const LIMIT = 20;

const spotify = SpotifyApi.withClientCredentials(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET);

const songs: Array<SongPreview> = [];

let offset = 0;
let result;

console.log(`Seeding songs from Spotify playlist ${PLAYLIST_ID}...\n`);

do {
  // https://developer.spotify.com/documentation/web-api/reference/get-playlists-tracks
  result = await spotify.playlists.getPlaylistItems(PLAYLIST_ID, undefined, undefined, LIMIT, offset);

  const artists = await spotify.artists.get(
    result.items.flatMap((item) => {
      return item.track.artists.map((artist) => {
        return artist.id;
      });
    })
  );

  for (const item of result.items) {
    const itemArtists = artists.filter((artist) => {
      return item.track.artists.some((trackArtist) => {
        return trackArtist.id === artist.id;
      });
    });

    const uniqueItemArtists = itemArtists.filter((artist, index, self) => {
      return (
        index ===
        self.findIndex((a) => {
          return a.id === artist.id;
        })
      );
    });

    process.stdout.write(`Seeding song: ${item.track.name}...  `);

    // This is extremely crude, but this is a script to seed data. This will not be run often or in production.
    if (!item.track.preview_url) {
      process.stdout.write("Missing preview, fetching...  ");
      const res = await fetch(`https://open.spotify.com/embed/track/${item.track.id}`);
      const text = await res.text();

      const previewMatch = /"audioPreview":\s*{\s*"url":\s*"(.+?)"\s*},?/.exec(text);

      if (previewMatch) {
        const unsafePreviewUrl = previewMatch[1].replaceAll(String.raw`\u0026`, "&");

        item.track.preview_url = z.url().parse(unsafePreviewUrl);
      }
    }

    console.log("Done.");

    songs.push(mapSpotifyTrackToSong(item.track, uniqueItemArtists));
  }

  offset += LIMIT;
} while (result.next);

await fs.writeFile(OUTPUT_URL, JSON.stringify(songs, null, 2));

console.log(`Seeded ${songs.length} songs and wrote to ${OUTPUT_URL.pathname}`);

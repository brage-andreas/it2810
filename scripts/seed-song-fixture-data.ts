import { SpotifyApi } from "@spotify/web-api-ts-sdk";
import fs from "node:fs/promises";
import z from "zod";
import { mapSpotifyTrackToSong } from "../src/api/modules/spotify/spotify-service.ts";
import { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } from "../src/api/env.ts";
import { type SongPreview } from "../src/api/modules/song/song-types.ts";

// This file fetches songs from a public Spotify playlist and writes them to a local JSON file.
// We then import that JSON file as fixture data.

// https://open.spotify.com/playlist/2NaHU43dwBsMBaSOAf8rv7  Brage's playlist
// https://open.spotify.com/playlist/6R8aNk6HDQ1YDl0ZBTip1f  Deathbrain's playlist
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

  const artistIds = result.items.flatMap((item) => {
    return item.track.artists.map((artist) => {
      return artist.id;
    });
  });

  const artists = await spotify.artists.get(artistIds);

  for (const track of result.items) {
    const artistsForTrack = artists.filter((artist) => {
      return track.track.artists.some((trackArtist) => {
        return trackArtist.id === artist.id;
      });
    });

    process.stdout.write(`Seeding song: ${track.track.name}...  `);

    // This is extremely crude, but this is a script to seed data. This will not be run often or in production.
    if (!track.track.preview_url) {
      process.stdout.write("Missing preview, fetching...  ");
      const res = await fetch(`https://open.spotify.com/embed/track/${track.track.id}`);
      const text = await res.text();

      const previewMatch = /"audioPreview":\s*{\s*"url":\s*"(.+?)"\s*},?/.exec(text);

      if (previewMatch) {
        const unsafePreviewUrl = previewMatch[1].replaceAll(String.raw`\u0026`, "&");

        track.track.preview_url = z.url().parse(unsafePreviewUrl);
      }
    }

    console.log("Done.");

    songs.push(mapSpotifyTrackToSong(track.track, artistsForTrack));
  }

  offset += LIMIT;
} while (result.next);

await fs.writeFile(OUTPUT_URL, JSON.stringify(songs, null, 2));

console.log(`Seeded ${songs.length} songs and wrote to ${OUTPUT_URL.pathname}`);

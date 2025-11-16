import { SpotifyApi } from "@spotify/web-api-ts-sdk";
import fs from "node:fs/promises";
import { mapSpotifyTrackToSong } from "../src/api/modules/spotify/spotify-service.ts";
import { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } from "../src/api/env.ts";
import { type Song } from "../src/api/modules/song/song-types.ts";

// https://open.spotify.com/playlist/2NaHU43dwBsMBaSOAf8rv7
const PLAYLIST_ID = "2NaHU43dwBsMBaSOAf8rv7";
const OUTPUT_URL = new URL("songs.json", import.meta.url);
const LIMIT = 20;

const spotify = SpotifyApi.withClientCredentials(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET);

const songs: Array<Song> = [];

let offset = 0;
let result;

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

    songs.push(mapSpotifyTrackToSong(item.track, uniqueItemArtists));
  }

  offset += LIMIT;
} while (result.next);

await fs.writeFile(OUTPUT_URL, JSON.stringify(songs, null, 2));

console.log(`Seeded ${songs.length} songs and wrote to ${OUTPUT_URL.pathname}`);

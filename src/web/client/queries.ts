import { type ArtistFilter } from "../../api/modules/artist/artist-types.ts";
import { type SongFilter } from "../../api/modules/song/song-types.ts";
import { graphql, type Song } from "../../types/client.ts";
import { type Page } from "../../types/pagination.ts";

const songs = (filter: SongFilter, page: Page) => {
  const query = graphql(`
    query Query($input: SongsQueryInput!, $first: Int, $after: String) {
      songs(input: $input, first: $first, after: $after) {
        nodes {
          id
          artists {
            id
            name
            imageUrl
          }
          audioPreviewUrl
          date
          embedUrl
          thumbnailUrl
          title

          averageRating
          reviews {
            id
            songId
            rating
            text
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `);

  return {
    query,
    variables: { input: { ...filter }, ...page },
  };
};

const song = (songId: Song["id"]) => {
  const query = graphql(`
    query Song($songId: ID!) {
      song(id: $songId) {
        id
        artists {
          id
          name
          imageUrl
        }
        audioPreviewUrl
        date
        embedUrl
        thumbnailUrl
        title

        averageRating
        reviews {
          id
          songId
          rating
          text
        }
      }
    }
  `);

  return {
    query,
    variables: { songId },
  };
};

const spotifyTrack = (trackUrl: string) => {
  const query = graphql(`
    query SpotifyTrack($trackUrl: String!) {
      spotifyTrack(trackUrl: $trackUrl) {
        id
        artists {
          id
          name
          imageUrl
        }
        audioPreviewUrl
        date
        embedUrl
        thumbnailUrl
        title
      }
    }
  `);

  return {
    query,
    variables: { trackUrl },
  };
};

const artists = (filter: ArtistFilter, page: Page) => {
  const query = graphql(`
    query Artists($input: ArtistsQueryInput!) {
      artists(input: $input) {
        nodes {
          id
          name
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `);

  return {
    query,
    variables: { input: { ...filter, ...page } },
  };
};

export const queries = {
  artists,
  song,
  songs,
  spotifyTrack,
};

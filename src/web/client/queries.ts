import { type SongFilter, type SongId } from "../../api/modules/song/song-types.ts";
import { type Page } from "../../types/pagination.ts";
import { graphql } from "../../types/client.ts";

const songs = (filter: SongFilter, page: Page) => {
  const query = graphql(`
    query Query($searchTerm: String, $first: Int!, $after: String) {
      songs(searchTerm: $searchTerm, first: $first, after: $after) {
        nodes {
          id
          artists {
            id
            name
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
    variables: { ...filter, ...page },
  };
};

const song = (songId: SongId) => {
  const query = graphql(`
    query Song($songId: ID!) {
      song(id: $songId) {
        id
        artists {
          id
          name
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

export const queries = {
  song,
  songs,
  spotifyTrack,
};

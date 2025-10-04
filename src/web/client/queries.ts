import { type SongId } from "../../api/modules/song/song-types.ts";
import { graphql } from "../../types/index.ts";

const songs = (limit: number) => {
  const query = graphql(`
    query Query($limit: Int) {
      songs(limit: $limit) {
        id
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
    variables: { limit },
  };
};

const song = (songId: SongId) => {
  const query = graphql(`
    query Song($songId: ID!) {
      song(id: $songId) {
        id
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

export const queries = {
  song,
  songs,
};

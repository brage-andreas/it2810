import { graphql } from "../../types/gql/index.ts";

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

export const queries = {
  songs,
};

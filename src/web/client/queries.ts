import type z from "zod";
import {
  type Artist,
  type ArtistsQueryInput,
  graphql,
  type Song,
  type SongsQueryInput,
  type User,
  type UsersQueryInput,
} from "../../types/client.ts";
import { type Page } from "../../types/pagination.ts";

const songs = (filter: SongsQueryInput, page: Page<z.ZodString>) => {
  const query = graphql(`
    query Songs($input: SongsQueryInput!, $first: Int, $after: String) {
      songs(input: $input, first: $first, after: $after) {
        nodes {
          id
          createdAt
          artists {
            id
            createdAt
            name
            imageUrl
            popularity
            genres
          }
          previewUrl
          imageUrl
          title
          popularity
          releasedAt
          reviews {
            id
            createdAt
            song {
              id
              createdAt
              previewUrl
              imageUrl
              title
              popularity
              releasedAt
              averageRating
            }
            user {
              username
              displayName
              avatarUri
              createdAt
            }
            rating
            text
          }
          averageRating
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  `);

  return {
    query,
    variables: { input: filter, ...page },
  };
};

const song = (songId: Song["id"]) => {
  const query = graphql(`
    query Song($songId: ID!) {
      song(id: $songId) {
        id
        createdAt
        artists {
          id
          createdAt
          name
          imageUrl
          popularity
          genres
        }
        previewUrl
        imageUrl
        title
        popularity
        releasedAt
        reviews {
          id
          createdAt
          song {
            id
            createdAt
            artists {
              id
              createdAt
              name
              imageUrl
              popularity
              genres
            }
            previewUrl
            imageUrl
            title
            popularity
            releasedAt
            averageRating
          }
          user {
            username
            displayName
            avatarUri
            createdAt
          }
          rating
          text
        }
        averageRating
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
        createdAt
        artists {
          id
          createdAt
          name
          imageUrl
          popularity
          genres
        }
        previewUrl
        releasedAt
        imageUrl
        title
        popularity
      }
    }
  `);

  return {
    query,
    variables: { trackUrl },
  };
};

const artist = (artistId: Artist["id"]) => {
  const query = graphql(`
    query Artist($artistId: ID!) {
      artist(id: $artistId) {
        id
        createdAt
        name
        imageUrl
        popularity
        genres
      }
    }
  `);

  return {
    query,
    variables: { artistId },
  };
};

const artists = (filter: ArtistsQueryInput, page: Page<z.ZodString>) => {
  const query = graphql(`
    query Artists($input: ArtistsQueryInput!, $first: Int, $after: String) {
      artists(input: $input, first: $first, after: $after) {
        nodes {
          id
          createdAt
          name
          imageUrl
          popularity
          genres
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
    variables: { input: filter, ...page },
  };
};

const me = () => {
  const query = graphql(`
    query Me {
      me {
        username
        displayName
        avatarUri
        createdAt
        reviews {
          id
          createdAt
          song {
            id
            createdAt
            artists {
              id
              createdAt
              name
              imageUrl
              popularity
              genres
            }
            previewUrl
            imageUrl
            title
            popularity
            releasedAt
            averageRating
          }
          user {
            username
            displayName
            avatarUri
            createdAt
          }
          rating
          text
        }
      }
    }
  `);

  return {
    query,
    variables: {},
  };
};

const user = (username: User["username"]) => {
  const query = graphql(`
    query User($username: String!) {
      user(username: $username) {
        username
        displayName
        avatarUri
        createdAt
        reviews {
          id
          createdAt
          song {
            id
            createdAt
            artists {
              id
              createdAt
              name
              imageUrl
              popularity
              genres
            }
            previewUrl
            imageUrl
            title
            popularity
            releasedAt
            averageRating
          }
          user {
            username
            displayName
            avatarUri
            createdAt
          }
          rating
          text
        }
      }
    }
  `);

  return {
    query,
    variables: { username },
  };
};

const usernameExists = (username: string) => {
  const query = graphql(`
    query UsernameExists($username: String!) {
      usernameExists(username: $username)
    }
  `);

  return {
    query,
    variables: { username },
  };
};

const leaderboardUsers = (filter: UsersQueryInput, page: Page<z.ZodString>) => {
  const query = graphql(`
    query LeaderboardUsers($input: UsersQueryInput!, $first: Int, $after: String) {
      users(input: $input, first: $first, after: $after) {
        nodes {
          username
          displayName
          avatarUri
          createdAt
          reviews {
            id
          }
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  `);

  return {
    query,
    variables: { input: filter, ...page },
  };
};

export const queries = {
  artist,
  artists,
  leaderboardUsers,
  me,
  song,
  songs,
  spotifyTrack,
  user,
  usernameExists,
};

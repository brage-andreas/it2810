import {
  type Artist,
  type ArtistsQueryInput,
  graphql,
  type ReviewsQueryInput,
  type Song,
  type SongsQueryInput,
  type User,
  type UsersQueryInput,
} from "../types/client-graphql-types.ts";
import { type Page } from "../types/pagination.ts";

const songs = (filter: SongsQueryInput, page: Page) => {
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
            songCount
            averageRating
          }
          previewUrl
          imageUrl
          title
          popularity
          releasedAt
          averageRating
          reviewCount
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
          songCount
          averageRating
        }
        previewUrl
        imageUrl
        title
        popularity
        releasedAt
        averageRating
        reviewCount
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
        songCount
        averageRating
      }
    }
  `);

  return {
    query,
    variables: { artistId },
  };
};

const artists = (filter: ArtistsQueryInput, page: Page) => {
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
          songCount
          averageRating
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
        favoriteSongIds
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
      }
    }
  `);

  return {
    query,
    variables: { username },
  };
};

const reviews = (filter: ReviewsQueryInput, page: Page) => {
  const query = graphql(`
    query Reviews($input: ReviewsQueryInput!, $first: Int, $after: String) {
      reviews(input: $input, first: $first, after: $after) {
        nodes {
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
            reviewCount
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

const myReview = (songId: Song["id"]) => {
  const query = graphql(`
    query MyReview($songId: ID!) {
      myReview(input: $songId) {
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
          reviewCount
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
  `);

  return {
    query,
    variables: { songId },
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

const leaderboardUsers = (filter: UsersQueryInput, page: Page) => {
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

const statistics = (username?: string) => {
  const query = graphql(`
    query Statistics($username: ID) {
      statistics(username: $username) {
        communityStats {
          reviewsWritten
          songsAdded
          songsFavorited
        }
        userStats {
          reviewsWritten
          songsAdded
          songsFavorited
        }
      }
    }
  `);

  return {
    query,
    variables: { username },
  };
};

export const queries = {
  artist,
  artists,
  leaderboardUsers,
  me,
  myReview,
  reviews,
  song,
  songs,
  spotifyTrack,
  statistics,
  user,
  usernameExists,
};

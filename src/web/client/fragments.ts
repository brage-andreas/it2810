import { graphql } from "../types/client-graphql-types.ts";

export const SongFragment = graphql(`
  fragment Song on Song {
    id
    createdAt
    title
    releasedAt
    imageUrl
    previewUrl
    popularity
    averageRating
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
    reviewCount
  }
`);

export const ReviewFragment = graphql(`
  fragment Review on Review {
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
`);

export const ArtistFragment = graphql(`
  fragment Artist on Artist {
    id
    createdAt
    name
    imageUrl
    popularity
    genres
  }
`);

export const LeaderboardUserFragment = graphql(`
  fragment LeaderboardUser on User {
    username
    displayName
    avatarUri
    createdAt
    reviews {
      id
    }
  }
`);

import { graphql } from "../../types/client.ts";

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
    }
    reviews {
      id
      createdAt
      rating
      text
      user {
        username
        displayName
        avatarUri
        createdAt
      }
      song {
        id
      }
    }
  }
`);

export const ReviewFragment = graphql(`
  fragment Review on Review {
    id
    createdAt
    rating
    text
    user {
      username
      displayName
      avatarUri
      createdAt
    }
    song {
      id
      createdAt
      title
      imageUrl
      previewUrl
      releasedAt
      popularity
      averageRating
    }
  }
`);

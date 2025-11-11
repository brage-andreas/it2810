import { graphql } from "../../types/client.ts";

export const SongFragment = graphql(`
  fragment Song on Song {
    id
    title
    date
    thumbnailUrl
    audioPreviewUrl
    embedUrl
    averageRating
    artists {
      id
      name
      imageUrl
    }
    reviews {
      id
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
      title
      thumbnailUrl
      audioPreviewUrl
      embedUrl
      date
      averageRating
    }
  }
`);

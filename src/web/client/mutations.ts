import { type UseMutationExecute } from "urql";
import {
  type CreateReviewInput,
  type CreateReviewMutation,
  type CreateSongInput,
  type CreateSongMutation,
  type Exact,
  graphql,
  type LoginMutation,
  type LogoutMutation,
} from "../types/client-graphql-types.ts";
import { type LoginInput } from "../../api/types/resolver-graphql-types.ts";

export const createSong = graphql(`
  mutation CreateSong($input: CreateSongInput!) {
    createSong(input: $input) {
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
      releasedAt
    }
  }
`);

const createReview = graphql(`
  mutation CreateReview($input: CreateReviewInput!) {
    createReview(input: $input) {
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
        releasedAt
        reviews {
          id
          rating
          text
        }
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
`);

const updateReview = graphql(`
  mutation UpdateReview($input: UpdateReviewInput!) {
    updateReview(input: $input) {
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
        releasedAt
        reviews {
          id
          rating
          text
        }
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
`);

const login = graphql(`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      username
      displayName
      avatarUri
      createdAt
      favoriteSongIds
    }
  }
`);

const logout = graphql(`
  mutation Logout {
    logout
  }
`);

const registerUser = graphql(`
  mutation RegisterUser($input: CreateUserInput!) {
    register(input: $input) {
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
          releasedAt
          popularity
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

const setSongFavorite = graphql(`
  mutation SetSongFavorite($input: SetSongFavoriteInput!) {
    setSongFavorite(input: $input)
  }
`);

export const mutations = {
  createReview,
  createSong,
  login,
  logout,
  registerUser,
  setSongFavorite,
  updateReview,
} as const;

export type UseCreateReviewMutation = UseMutationExecute<CreateReviewMutation, Exact<{ input: CreateReviewInput }>>;
export type UseCreateSongMutation = UseMutationExecute<CreateSongMutation, Exact<{ input: CreateSongInput }>>;
export type UseLoginMutation = UseMutationExecute<LoginMutation, Exact<{ input: LoginInput }>>;
export type UseLogoutMutation = UseMutationExecute<LogoutMutation, Exact<Record<string, never>>>;

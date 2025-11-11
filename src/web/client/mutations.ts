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
} from "../../types/client.ts";
import { type LoginInput } from "../../types/resolvers.ts";

export const createSong = graphql(`
  mutation CreateSong($input: CreateSongInput!) {
    createSong(input: $input) {
      id
      artists {
        id
        name
        imageUrl
      }
      audioPreviewUrl
      embedUrl
      thumbnailUrl
      title
      date
    }
  }
`);

const createReview = graphql(`
  mutation CreateReview($input: CreateReviewInput!) {
    createReview(input: $input) {
      id
      song {
        id
        artists {
          id
          name
          imageUrl
        }
        audioPreviewUrl
        embedUrl
        thumbnailUrl
        title
        date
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
      reviews {
        id
        song {
          id
          artists {
            id
            name
            imageUrl
          }
          audioPreviewUrl
          embedUrl
          thumbnailUrl
          title
          date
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
        song {
          id
          artists {
            id
            name
            imageUrl
          }
          audioPreviewUrl
          embedUrl
          thumbnailUrl
          title
          date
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

export const mutations = {
  createReview,
  createSong,
  login,
  logout,
  registerUser,
} as const;

export type UseCreateReviewMutation = UseMutationExecute<CreateReviewMutation, Exact<{ input: CreateReviewInput }>>;
export type UseCreateSongMutation = UseMutationExecute<CreateSongMutation, Exact<{ input: CreateSongInput }>>;
export type UseLoginMutation = UseMutationExecute<LoginMutation, Exact<{ input: LoginInput }>>;
export type UseLogoutMutation = UseMutationExecute<LogoutMutation, Exact<Record<string, never>>>;

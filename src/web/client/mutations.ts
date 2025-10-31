import { type UseMutationExecute } from "urql";
import { type CreateReviewMutation, type CreateSongMutation } from "../../types/__generated__/graphql.ts";
import { type CreateReviewInput, type CreateSongInput, type Exact, graphql } from "../../types/client.ts";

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
      songId
      rating
      text
    }
  }
`);

export const mutations = {
  createReview,
  createSong,
} as const;

export type UseCreateReviewMutation = UseMutationExecute<CreateReviewMutation, Exact<{ input: CreateReviewInput }>>;
export type UseCreateSongMutation = UseMutationExecute<CreateSongMutation, Exact<{ input: CreateSongInput }>>;

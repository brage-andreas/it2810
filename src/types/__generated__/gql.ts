/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation CreateSong($input: CreateSongInput!) {\n    createSong(input: $input) {\n      id\n      artists {\n        id\n        name\n        imageUrl\n      }\n      audioPreviewUrl\n      embedUrl\n      thumbnailUrl\n      title\n      date\n    }\n  }\n": typeof types.CreateSongDocument,
    "\n  mutation CreateReview($input: CreateReviewInput!) {\n    createReview(input: $input) {\n      songId\n      rating\n      text\n    }\n  }\n": typeof types.CreateReviewDocument,
    "\n    query Query($input: SongsQueryInput!, $first: Int, $after: String) {\n      songs(input: $input, first: $first, after: $after) {\n        nodes {\n          id\n          artists {\n            id\n            name\n            imageUrl\n          }\n          audioPreviewUrl\n          date\n          embedUrl\n          thumbnailUrl\n          title\n\n          averageRating\n          reviews {\n            id\n            songId\n            rating\n            text\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  ": typeof types.QueryDocument,
    "\n    query Song($songId: ID!) {\n      song(id: $songId) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n\n        averageRating\n        reviews {\n          id\n          songId\n          rating\n          text\n        }\n      }\n    }\n  ": typeof types.SongDocument,
    "\n    query SpotifyTrack($trackUrl: String!) {\n      spotifyTrack(trackUrl: $trackUrl) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n      }\n    }\n  ": typeof types.SpotifyTrackDocument,
    "\n    query Artist($artistId: ID!) {\n      artist(id: $artistId) {\n        id\n        name\n        imageUrl\n      }\n    }\n  ": typeof types.ArtistDocument,
    "\n    query Artists($input: ArtistsQueryInput!) {\n      artists(input: $input) {\n        nodes {\n          id\n          name\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  ": typeof types.ArtistsDocument,
};
const documents: Documents = {
    "\n  mutation CreateSong($input: CreateSongInput!) {\n    createSong(input: $input) {\n      id\n      artists {\n        id\n        name\n        imageUrl\n      }\n      audioPreviewUrl\n      embedUrl\n      thumbnailUrl\n      title\n      date\n    }\n  }\n": types.CreateSongDocument,
    "\n  mutation CreateReview($input: CreateReviewInput!) {\n    createReview(input: $input) {\n      songId\n      rating\n      text\n    }\n  }\n": types.CreateReviewDocument,
    "\n    query Query($input: SongsQueryInput!, $first: Int, $after: String) {\n      songs(input: $input, first: $first, after: $after) {\n        nodes {\n          id\n          artists {\n            id\n            name\n            imageUrl\n          }\n          audioPreviewUrl\n          date\n          embedUrl\n          thumbnailUrl\n          title\n\n          averageRating\n          reviews {\n            id\n            songId\n            rating\n            text\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  ": types.QueryDocument,
    "\n    query Song($songId: ID!) {\n      song(id: $songId) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n\n        averageRating\n        reviews {\n          id\n          songId\n          rating\n          text\n        }\n      }\n    }\n  ": types.SongDocument,
    "\n    query SpotifyTrack($trackUrl: String!) {\n      spotifyTrack(trackUrl: $trackUrl) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n      }\n    }\n  ": types.SpotifyTrackDocument,
    "\n    query Artist($artistId: ID!) {\n      artist(id: $artistId) {\n        id\n        name\n        imageUrl\n      }\n    }\n  ": types.ArtistDocument,
    "\n    query Artists($input: ArtistsQueryInput!) {\n      artists(input: $input) {\n        nodes {\n          id\n          name\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  ": types.ArtistsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateSong($input: CreateSongInput!) {\n    createSong(input: $input) {\n      id\n      artists {\n        id\n        name\n        imageUrl\n      }\n      audioPreviewUrl\n      embedUrl\n      thumbnailUrl\n      title\n      date\n    }\n  }\n"): (typeof documents)["\n  mutation CreateSong($input: CreateSongInput!) {\n    createSong(input: $input) {\n      id\n      artists {\n        id\n        name\n        imageUrl\n      }\n      audioPreviewUrl\n      embedUrl\n      thumbnailUrl\n      title\n      date\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateReview($input: CreateReviewInput!) {\n    createReview(input: $input) {\n      songId\n      rating\n      text\n    }\n  }\n"): (typeof documents)["\n  mutation CreateReview($input: CreateReviewInput!) {\n    createReview(input: $input) {\n      songId\n      rating\n      text\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Query($input: SongsQueryInput!, $first: Int, $after: String) {\n      songs(input: $input, first: $first, after: $after) {\n        nodes {\n          id\n          artists {\n            id\n            name\n            imageUrl\n          }\n          audioPreviewUrl\n          date\n          embedUrl\n          thumbnailUrl\n          title\n\n          averageRating\n          reviews {\n            id\n            songId\n            rating\n            text\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  "): (typeof documents)["\n    query Query($input: SongsQueryInput!, $first: Int, $after: String) {\n      songs(input: $input, first: $first, after: $after) {\n        nodes {\n          id\n          artists {\n            id\n            name\n            imageUrl\n          }\n          audioPreviewUrl\n          date\n          embedUrl\n          thumbnailUrl\n          title\n\n          averageRating\n          reviews {\n            id\n            songId\n            rating\n            text\n          }\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Song($songId: ID!) {\n      song(id: $songId) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n\n        averageRating\n        reviews {\n          id\n          songId\n          rating\n          text\n        }\n      }\n    }\n  "): (typeof documents)["\n    query Song($songId: ID!) {\n      song(id: $songId) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n\n        averageRating\n        reviews {\n          id\n          songId\n          rating\n          text\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query SpotifyTrack($trackUrl: String!) {\n      spotifyTrack(trackUrl: $trackUrl) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n      }\n    }\n  "): (typeof documents)["\n    query SpotifyTrack($trackUrl: String!) {\n      spotifyTrack(trackUrl: $trackUrl) {\n        id\n        artists {\n          id\n          name\n          imageUrl\n        }\n        audioPreviewUrl\n        date\n        embedUrl\n        thumbnailUrl\n        title\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Artist($artistId: ID!) {\n      artist(id: $artistId) {\n        id\n        name\n        imageUrl\n      }\n    }\n  "): (typeof documents)["\n    query Artist($artistId: ID!) {\n      artist(id: $artistId) {\n        id\n        name\n        imageUrl\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Artists($input: ArtistsQueryInput!) {\n      artists(input: $input) {\n        nodes {\n          id\n          name\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  "): (typeof documents)["\n    query Artists($input: ArtistsQueryInput!) {\n      artists(input: $input) {\n        nodes {\n          id\n          name\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n  "];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;
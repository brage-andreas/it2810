export const typeDefs = `#graphql
  interface Track {
    id: String!
    artists: [Artist!]!
    audioPreviewUrl: String
    embedUrl: String!
    thumbnailUrl: String!
    title: String!
    date: String!
  }

  # Queries
  type Review {
    id: ID!
    song: Song!
    user: User!
    rating: Int!
    text: String
  }

  type Artist {
    id: String!
    name: String!
    imageUrl: String!
  }

  type BaseSong implements Track {
    id: String!
    artists: [Artist!]!
    audioPreviewUrl: String
    embedUrl: String!
    thumbnailUrl: String!
    title: String!
    date: String!
  }

  type Song implements Track {
    id: String!
    artists: [Artist!]!
    audioPreviewUrl: String
    embedUrl: String!
    thumbnailUrl: String!
    title: String!
    date: String!

    reviews: [Review!]!
    averageRating: Float
  }

  type PageInfo {
    endCursor: String
    hasNextPage: Boolean!
  }

  type SongConnection {
    nodes: [Song!]!
    pageInfo: PageInfo!
  }

  input SongsQueryInput {
    searchTerm: String
    artistIds: [ID!]
    songIds: [ID!]
    orderBy: String
    orderDirection: String
  }

  type ArtistConnection {
    nodes: [Artist!]!
    pageInfo: PageInfo!
  }

  input ArtistsQueryInput {
    searchTerm: String
    first: Int
    after: String
  }

  type User {
    username: String!
    displayName: String!
    avatarUri: String!
    createdAt: String!
    reviews: [Review!]!
  }

  type UserConnection {
    nodes: [User!]!
    pageInfo: PageInfo!
  }

  input UsersQueryInput {
    searchTerm: String
    reviewIds: [ID!]
    userIds: [ID!]
    orderBy: String
    orderDirection: String
  }

  type Query {
    artist(id: ID!): Artist
    artists(input: ArtistsQueryInput): ArtistConnection!
    song(id: ID!): Song
    songs(input: SongsQueryInput, first: Int, after: String): SongConnection!
    reviews(songId: ID!): [Review!]!
    averageRating(songId: ID!): Float
    spotifyTrack(trackUrl: String!): BaseSong
    user(username: String!): User
    users(input: UsersQueryInput, first: Int, after: String): UserConnection!
    me: User
    usernameExists(username: String!): Boolean!
  }

  # Mutations
  input ArtistWriteInput {
    id: String!
    name: String!
    imageUrl: String!
  }

  input SongWriteInput {
    title: String!
    thumbnailUrl: String!
    embedUrl: String!
    audioPreviewUrl: String
    date: String!
  }

  input ReviewWriteInput {
    rating: Int!
    text: String
  }

  input CreateSongInput {
    id: ID!
    artists: [ArtistWriteInput!]!
    data: SongWriteInput!
  }

  input CreateReviewInput {
    songId: ID!
    data: ReviewWriteInput!
  }

  input CreateUserInput {
    username: String!
    displayName: String!
    password: String!
  }

  input LoginInput {
    username: String!
    password: String!
  }

  type Mutation {
    createSong(input: CreateSongInput!): BaseSong!
    createReview(input: CreateReviewInput!): Review!
    register(input: CreateUserInput!): User!
    login(input: LoginInput!): User!
    logout: Boolean!
  }
`;

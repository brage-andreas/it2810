export const typeDefs = `#graphql
  interface Track {
    id: String!
    createdAt: String!
    artists: [Artist!]!
    previewUrl: String
    imageUrl: String!
    title: String!
    releasedAt: String!
    popularity: Int!
  }

  # Queries
  type Review {
    id: ID!
    createdAt: String!
    song: Song!
    user: User!
    rating: Int!
    text: String
  }

  type Artist {
    id: String!
    createdAt: String!
    name: String!
    imageUrl: String!
    popularity: Int!
    genres: [String!]!

    songCount: Int!
    averageRating: Float
  }

  type BaseSong implements Track {
    id: String!
    createdAt: String!
    artists: [Artist!]!
    previewUrl: String
    imageUrl: String!
    title: String!
    releasedAt: String!
    popularity: Int!
  }

  type Song implements Track {
    id: String!
    createdAt: String!
    createdBy: ID!
    artists: [Artist!]!
    previewUrl: String
    imageUrl: String!
    title: String!
    releasedAt: String!
    popularity: Int!

    reviews: [Review!]!
    reviewCount: Int!
    averageRating: Float
  }

  type PageInfo {
    endCursor: String
    hasNextPage: Boolean!
  }

  type ReviewConnection {
    nodes: [Review!]!
    pageInfo: PageInfo!
  }

  input ReviewsQueryInput {
    songId: ID
    username: String
    excludeUsernames: [String!]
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
    isFavorite: Boolean
    createdBy: ID
  }

  type ArtistConnection {
    nodes: [Artist!]!
    pageInfo: PageInfo!
  }

  input ArtistsQueryInput {
    searchTerm: String
    songSearchTerm: String
    hasFavoritedSong: Boolean
    orderBy: String
    orderDirection: String
  }

  type User {
    username: String!
    displayName: String!
    avatarUri: String!
    createdAt: String!
    reviews: [Review!]!
  }

  type UserWithFavorites {
    username: String!
    displayName: String!
    avatarUri: String!
    createdAt: String!
    favoriteSongIds: [ID!]!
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

  type Statistics {
    reviewsWritten: Int!
    songsFavorited: Int!
    songsAdded: Int!
  }

  type AggregatedStatistics {
    communityStats: Statistics!
    userStats: Statistics
  }

  type Query {
    artist(id: ID!): Artist
    artists(input: ArtistsQueryInput, first: Int, after: String): ArtistConnection!
    song(id: ID!): Song
    songs(input: SongsQueryInput, first: Int, after: String): SongConnection!
    reviews(input: ReviewsQueryInput!, first: Int, after: String): ReviewConnection!
    statistics(username: ID): AggregatedStatistics!
    myReview(input: ID!): Review
    averageRating(songId: ID!): Float
    spotifyTrack(trackUrl: String!): BaseSong
    user(username: String!): User
    users(input: UsersQueryInput, first: Int, after: String): UserConnection!
    me: UserWithFavorites
    usernameExists(username: String!): Boolean!
  }

  # Mutations
  input ArtistWriteInput {
    id: String!
    name: String!
    imageUrl: String!
    popularity: Int!
    genres: [String!]!
  }

  input SongWriteInput {
    title: String!
    imageUrl: String!
    previewUrl: String
    releasedAt: String!
    popularity: Int!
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

  input UpdateReviewInput {
    reviewId: ID!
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

  input SetSongFavoriteInput {
    songId: ID!
    favorite: Boolean!
  }

  type Mutation {
    createSong(input: CreateSongInput!): BaseSong!
    createReview(input: CreateReviewInput!): Review!
    updateReview(input: UpdateReviewInput!): Review!
    register(input: CreateUserInput!): User!
    login(input: LoginInput!): UserWithFavorites!
    logout: Boolean!
    setSongFavorite(input: SetSongFavoriteInput!): Boolean!
  }
`;

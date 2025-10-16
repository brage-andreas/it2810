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

  type Review {
    id: ID!
    songId: ID!
    rating: Int!
    text: String
  }

  type Artist {
    id: String!
    name: String!
  }

  type SpotifyTrack implements Track {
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

  type Query {
    song(id: ID!): Song
    songs(searchTerm: String, first: Int = 50, after: String = null): SongConnection!
    reviews(songId: ID!): [Review!]!
    averageRating(songId: ID!): Float
    spotifyTrack(trackUrl: String!): SpotifyTrack
  }

  type PageInfo {
    endCursor: String
    hasNextPage: Boolean!
  }

  type SongConnection {
    nodes: [Song!]!
    pageInfo: PageInfo!
  }
`;

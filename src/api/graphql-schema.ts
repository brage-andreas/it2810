export const typeDefs = `#graphql
  type Song {
    id: ID!
    title: String!
    reviews: [Review!]!
    averageRating: Float
  }

  type Review {
    id: ID!
    songId: ID!
    rating: Int!
    text: String
  }

  type Query {
    song(id: ID!): Song
    songs(searchTerm: String, first: Int = 50, after: String = null): SongConnection!
    reviews(songId: ID!): [Review!]!
    averageRating(songId: ID!): Float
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

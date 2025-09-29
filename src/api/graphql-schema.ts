export const typeDefs = `#graphql
  type Song {
    id: ID!
    title: String!
    reviews: [Review!]!
    averageRating: Float!
  }

  type Review {
    id: ID!
    songId: ID!
    rating: Int!
    text: String
  }

  type Query {
    song(id: ID!): Song
    songs(limit: Int = 50): [Song!]!
    reviews(songId: ID!): [Review!]!
    averageRating(songId: ID!): Float!
  }
`;

const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type Query {
    route(start: String!, end: String!, mode: String!): Route
    userPreferences(userId: String!): UserPreferences
  }

  type Mutation {
    updateUserPreferences(userId: String!, mode: String!): UserPreferences
  }

  type Route {
    distance: Float
    duration: Float
    mode: String
    steps: [String]
    coordinates: [[Float]]
  }

  type UserPreferences {
    id: String
    userId: String
    preferredMode: String
    createdAt: String
  }
`;

module.exports = typeDefs;
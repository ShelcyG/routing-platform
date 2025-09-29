import { gql } from '@apollo/client';

export const GET_ROUTE = gql`
  query GetRoute($start: String!, $end: String!, $mode: String!) {
    route(start: $start, end: $end, mode: $mode) {
      distance
      duration
      mode
      steps
      coordinates
    }
  }
`;

export const GET_USER_PREFERENCES = gql`
  query GetUserPreferences($userId: String!) {
    userPreferences(userId: $userId) {
      id
      userId
      preferredMode
      createdAt
    }
  }
`;

export const UPDATE_USER_PREFERENCES = gql`
  mutation UpdateUserPreferences($userId: String!, $mode: String!) {
    updateUserPreferences(userId: $userId, mode: $mode) {
      id
      userId
      preferredMode
      createdAt
    }
  }
`;
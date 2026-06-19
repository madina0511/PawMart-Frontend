import { gql } from "@apollo/client";

export const GET_CHAT_HISTORY = gql`
  query ChatHistory($sessionId: ID!) {
    chatHistory(sessionId: $sessionId) {
      _id
      messages {
        role
        content
        timestamp
      }
    }
  }
`;

export const GET_MY_SESSIONS = gql`
  query MySessions {
    mySessions {
      _id
      messages {
        role
        content
        timestamp
      }
    }
  }
`;

import { gql } from "@apollo/client";

export const ASK_AI = gql`
  mutation AskAI($askAiInput: AskAiInput!) {
    askAI(askAiInput: $askAiInput) {
      answer
      sessionId
    }
  }
`;

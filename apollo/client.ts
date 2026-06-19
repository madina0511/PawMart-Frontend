import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  ApolloLink,
} from "@apollo/client";
import { onError } from "@apollo/client/link/error";

const httpLink = createHttpLink({
  uri: "http://localhost:3000/graphql",
  credentials: "include",
});

const errorLink = onError((error: any) => {
  const graphQLErrors = error?.result?.errors;
  const networkError = error?.networkError;

  if (graphQLErrors) {
    graphQLErrors.forEach((err: any) => {
      console.error(`GraphQL error: ${err.message}`);
      if (err.extensions?.code === "UNAUTHENTICATED") {
        if (typeof window !== "undefined") {
          window.location.href = "/auth/login";
        }
      }
    });
  }

  if (networkError) {
    console.error(`Network error: ${networkError}`);
  }
});

export const client = new ApolloClient({
  link: ApolloLink.from([errorLink, httpLink]),
  cache: new InMemoryCache(),
});

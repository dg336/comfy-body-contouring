import { HttpLink, ApolloClient, InMemoryCache } from "@apollo/client";
import { registerApolloClient } from "@apollo/client-integration-nextjs";

export const { getClient, query, PreloadQuery } = registerApolloClient(() => {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      uri: process.env.ERXES_API_URL || "https://dekenex.next.erxes.io/gateway/graphql",
      headers: {
        "x-app-token": process.env.ERXES_APP_TOKEN || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRQb3J0YWxJZCI6IjFmN1pid1gtWVA5Zmc1MmpRLTlfSyIsImlhdCI6MTc4MTc3ODkwMn0.SNGl8ElY7biFhrt6ZZU_2EGSC2eLtdgnWtifxADIgLQ",
      },
    }),
  });
});
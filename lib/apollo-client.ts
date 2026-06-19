import { HttpLink, ApolloClient, InMemoryCache } from "@apollo/client";
import { registerApolloClient } from "@apollo/client-integration-nextjs";

export const { getClient, query, PreloadQuery } = registerApolloClient(() => {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      uri: process.env.ERXES_API_URL || "https://dekenex.next.erxes.io/gateway/graphql",
      headers: {
        "x-app-token": process.env.ERXES_APP_TOKEN || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRQb3J0YWxJZCI6IlMxR2tiZV9YS1M3QXF3ZUxRMzJsdCIsImlhdCI6MTc4MTYwNTk4MX0.o3C737w6OL0JLZAfz-mJd8bi9xG_jzgeQ8GNUW6S-PQ",
      },
    }),
  });
});
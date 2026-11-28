import { QueryClient } from "@tanstack/react-query";

const STALE_TIME_MS = 1000 * 60 * 30;

// One client per router: on the server that means one per request, so users
// never share a cache and it is freed when the request ends.
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME_MS,
      },
    },
  });
}

import { QueryClient } from "@tanstack/react-query";

import { MS_PER_SECOND, SECONDS_PER_MINUTE } from "@/config/constants";

const STALE_TIME_MINUTES = 30;
const STALE_TIME_MS = STALE_TIME_MINUTES * SECONDS_PER_MINUTE * MS_PER_SECOND;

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

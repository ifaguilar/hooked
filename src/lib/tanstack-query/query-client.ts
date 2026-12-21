import { QueryClient } from "@tanstack/react-query";

import { MS_PER_SECOND, SECONDS_PER_MINUTE } from "@/config/constants";

const STALE_TIME_MINUTES = 30;
const STALE_TIME_MS = STALE_TIME_MINUTES * SECONDS_PER_MINUTE * MS_PER_SECOND;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME_MS,
      },
    },
  });
}

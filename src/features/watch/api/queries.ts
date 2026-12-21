import { queryOptions } from "@tanstack/react-query";

import { fetchCountry } from "@/features/watch/api/fetch-country";
import { getServices } from "@/features/watch/api/functions";
import type { ServicesParams } from "@/features/watch/types";
import { queryKeys } from "@/lib/tanstack-query/query-keys";

export const watchQueries = {
  country: () =>
    queryOptions({
      queryKey: queryKeys.COUNTRY,
      queryFn: fetchCountry,
      staleTime: Infinity,
      gcTime: Infinity,
    }),

  services: (params: ServicesParams) =>
    queryOptions({
      queryKey: [...queryKeys.WATCH_SERVICES, params],
      queryFn: () => getServices({ data: params }),
      retry: 1,
    }),
};

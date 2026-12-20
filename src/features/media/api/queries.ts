import { queryOptions } from "@tanstack/react-query";

import { MS_PER_SECOND, SECONDS_PER_MINUTE } from "@/config/constants";
import { getTrendingTitles } from "@/features/media/api/functions";
import { queryKeys } from "@/lib/tanstack-query/query-keys";

const TRENDING_FRESH_MINUTES = 30;

export const mediaQueries = {
  trending: () =>
    queryOptions({
      queryKey: queryKeys.TRENDING_TITLES,
      queryFn: () => getTrendingTitles(),
      staleTime: TRENDING_FRESH_MINUTES * SECONDS_PER_MINUTE * MS_PER_SECOND,
      retry: false,
    }),
};

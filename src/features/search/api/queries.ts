import { keepPreviousData, queryOptions } from "@tanstack/react-query";

import { searchTitlesAndPeople } from "@/features/search/api/functions";
import { MIN_QUERY_LENGTH } from "@/features/search/constants";
import { queryKeys } from "@/lib/tanstack-query/query-keys";

export const searchQueries = {
  results: (query: string) =>
    queryOptions({
      queryKey: [...queryKeys.SEARCH, query],
      queryFn: () => searchTitlesAndPeople({ data: { query } }),
      enabled: query.length >= MIN_QUERY_LENGTH,
      placeholderData: keepPreviousData,
      retry: false,
    }),
};

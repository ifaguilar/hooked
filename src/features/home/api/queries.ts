import { queryOptions } from "@tanstack/react-query";

import { getHomePage } from "@/features/home/api/functions";
import { queryKeys } from "@/lib/tanstack-query/query-keys";

export const homeQueries = {
  page: () =>
    queryOptions({
      queryKey: queryKeys.HOME,
      queryFn: () => getHomePage(),
    }),
};

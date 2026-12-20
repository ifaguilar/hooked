import { queryOptions } from "@tanstack/react-query";

import {
  getPersonDetails,
  getTrendingPeople,
} from "@/features/people/api/functions";
import { queryKeys } from "@/lib/tanstack-query/query-keys";
import type { TMDBListParams } from "@/lib/tmdb/types/api";

export const personQueries = {
  trending: (params: TMDBListParams) =>
    queryOptions({
      queryKey: [...queryKeys.TRENDING_PEOPLE, params],
      queryFn: () => getTrendingPeople({ data: params }),
    }),

  details: (personId: number) =>
    queryOptions({
      queryKey: [...queryKeys.PERSON_DETAILS, personId],
      queryFn: () => getPersonDetails({ data: { personId } }),
    }),
};

import { queryOptions } from "@tanstack/react-query";

import {
  getPersonDetails,
  getPopularPeople,
} from "@/features/people/api/functions";
import { queryKeys } from "@/lib/tanstack-query/query-keys";
import type { TMDBListParams } from "@/lib/tmdb/types/api";

export const personQueries = {
  popular: (params: TMDBListParams) =>
    queryOptions({
      queryKey: [...queryKeys.POPULAR_PEOPLE, params],
      queryFn: () => getPopularPeople({ data: params }),
    }),

  details: (personId: number) =>
    queryOptions({
      queryKey: [...queryKeys.PERSON_DETAILS, personId],
      queryFn: () => getPersonDetails({ data: { personId } }),
    }),
};

import type {
  FetchQueryOptions,
  QueryClient,
  QueryKey,
} from "@tanstack/react-query";
import type { ParsedLocation } from "@tanstack/react-router";

import { redirectToCanonicalPage } from "@/lib/router/redirect-to-canonical-page";
import { pageHead } from "@/lib/seo/page-head";
import type { TMDBListParams, TMDBListResponse } from "@/lib/tmdb/types/api";
import { validateListSearch } from "@/lib/tmdb/utils/route-params";

type ListRouteConfig<T, TKey extends QueryKey> = {
  title: string;
  query: (
    params: TMDBListParams,
  ) => FetchQueryOptions<TMDBListResponse<T>, Error, TMDBListResponse<T>, TKey>;
};

export function listRouteOptions<T, TKey extends QueryKey>({
  title,
  query,
}: ListRouteConfig<T, TKey>) {
  return {
    validateSearch: validateListSearch,
    beforeLoad: ({
      location,
      search,
    }: {
      location: ParsedLocation;
      search: TMDBListParams;
    }) => redirectToCanonicalPage(location, search.page),
    loaderDeps: ({ search }: { search: TMDBListParams }) => ({
      page: search.page,
    }),
    loader: async ({
      context,
      deps,
    }: {
      context: { queryClient: QueryClient };
      deps: TMDBListParams;
    }) => {
      await context.queryClient.ensureQueryData(query(deps));
    },
    head: () => pageHead({ title }),
  };
}

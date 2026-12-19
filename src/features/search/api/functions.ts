import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  MAX_QUERY_LENGTH,
  MIN_QUERY_LENGTH,
} from "@/features/search/constants";
import { normalizeQuery } from "@/features/search/utils/normalize-query";
import { toSearchResults } from "@/features/search/utils/search-results";
import type { TMDBListResponse } from "@/lib/tmdb/types/api";
import type { MultiSearchItem } from "@/lib/tmdb/types/model";
import { tmdbFetch } from "@/lib/tmdb/utils/tmdb-fetch";

const SearchInputSchema = z.strictObject({
  query: z
    .string()
    .min(MIN_QUERY_LENGTH)
    .max(MAX_QUERY_LENGTH)
    .refine((query) => query === normalizeQuery(query)),
});

export const searchTitlesAndPeople = createServerFn()
  .validator(SearchInputSchema)
  .handler(async ({ data }) => {
    const { results } = await tmdbFetch<TMDBListResponse<MultiSearchItem>>(
      "/3/search/multi",
      { params: data },
    );

    return toSearchResults(results);
  });

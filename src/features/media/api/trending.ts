import type { TMDBListResponse } from "@/lib/tmdb/types/api";
import type { TrendingResult } from "@/lib/tmdb/types/model";
import { tmdbFetch } from "@/lib/tmdb/utils/tmdb-fetch";

export async function fetchTrendingTitles(): Promise<TrendingResult[]> {
  const list = await tmdbFetch<TMDBListResponse<TrendingResult>>(
    "/3/trending/all/day",
  );

  return list.results;
}

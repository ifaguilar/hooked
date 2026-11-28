import type { Dates } from "@/lib/tmdb/types/model";

export interface TMDBListParams {
  page: number;
}

export interface TMDBListResponse<T> {
  dates?: Dates;
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

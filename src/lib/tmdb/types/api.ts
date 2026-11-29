import type { Dates } from "@/lib/tmdb/types/model";

export type TMDBListParams = {
  page: number;
};

export type TMDBListResponse<T> = {
  dates?: Dates;
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

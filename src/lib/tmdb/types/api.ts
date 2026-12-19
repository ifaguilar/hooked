export type TMDBListParams = {
  page: number;
};

export type TMDBListResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

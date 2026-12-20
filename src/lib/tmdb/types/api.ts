export type TMDBListParams = {
  page: number;
};

export type ListPageData<T> = {
  page: number;
  totalPages: number;
  items: T[];
};

export type TMDBListResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

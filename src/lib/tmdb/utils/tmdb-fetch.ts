import { isNotFound, notFound } from "@tanstack/react-router";
import { createServerOnlyFn } from "@tanstack/react-start";

import { MAX_PAGES, MS_PER_SECOND } from "@/config/constants";
import { serverEnv } from "@/config/server-env";
import type {
  ListPageData,
  TMDBListParams,
  TMDBListResponse,
} from "@/lib/tmdb/types/api";
import { DEFAULT_TMDB_PARAMS } from "@/lib/tmdb/utils/constants";
import { assertPageExists } from "@/lib/tmdb/utils/list-page";

const HTTP_NOT_FOUND = 404;

const TIMEOUT_SECONDS = 5;
const TIMEOUT_MS = TIMEOUT_SECONDS * MS_PER_SECOND;

export type TMDBFetchOptions = {
  params?: Record<string, string | number | boolean>;
  signal?: AbortSignal;
};

async function requestTMDB<T>(url: URL, signal?: AbortSignal): Promise<T> {
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  const response = await fetch(url, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${serverEnv.TMDB_API_KEY}`,
    },
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  if (response.status === HTTP_NOT_FOUND) {
    throw notFound();
  }

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status}`);
  }

  return response.json();
}

export const tmdbFetch = createServerOnlyFn(
  async <T>(
    path: string,
    { params, signal }: TMDBFetchOptions = {},
  ): Promise<T> => {
    const url = new URL(`${serverEnv.TMDB_API_BASE_URL}${path}`);

    const mergedParams = {
      ...DEFAULT_TMDB_PARAMS,
      ...params,
    };

    Object.entries(mergedParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });

    try {
      return await requestTMDB<T>(url, signal);
    } catch (error) {
      if (!isNotFound(error)) {
        console.error(`TMDB request failed: ${path}`, error);
      }

      throw error;
    }
  },
);

type TMDBListFetchOptions<T, TItem> = TMDBFetchOptions &
  TMDBListParams & {
    toItem: (item: T) => TItem;
  };

export const tmdbFetchList = createServerOnlyFn(
  async <T, TItem>(
    path: string,
    { page, params, toItem }: TMDBListFetchOptions<T, TItem>,
  ): Promise<ListPageData<TItem>> => {
    const list = await tmdbFetch<TMDBListResponse<T>>(path, {
      params: { ...params, page },
    });

    assertPageExists(page, list.total_pages);

    return {
      page: list.page,
      totalPages: Math.min(list.total_pages, MAX_PAGES),
      items: list.results.map(toItem),
    };
  },
);

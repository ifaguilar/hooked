import { notFound } from "@tanstack/react-router";
import { createServerOnlyFn } from "@tanstack/react-start";

import { serverEnv } from "@/config/server-env";
import { DEFAULT_TMDB_PARAMS } from "@/lib/tmdb/utils/constants";

const HTTP_NOT_FOUND = 404;

export type TMDBFetchOptions = {
  params?: Record<string, string | number | boolean>;
};

export const tmdbFetch = createServerOnlyFn(
  async <T>(path: string, { params }: TMDBFetchOptions = {}): Promise<T> => {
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

    const response = await fetch(url, {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${serverEnv.TMDB_API_KEY}`,
      },
    });

    if (response.status === HTTP_NOT_FOUND) {
      throw notFound();
    }

    if (!response.ok) {
      throw new Error(
        `TMDB API error: ${response.status} ${response.statusText}`,
      );
    }

    return response.json();
  },
);

import { createServerOnlyFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";

import { serverEnv } from "@/config/server-env";
import { DEFAULT_TMDB_PARAMS } from "@/lib/tmdb/utils/constants";

export interface TMDBFetchOptions {
  params?: Record<string, string | number | boolean>;
}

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

    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.statusText}`);
    }

    // TMDB data is public and changes about daily, so one function run per
    // URL per day is enough. `durable` shares the cache across all edge nodes,
    // and Netlify-Vary ignores any query params except the server fn payload so
    // random params can't bypass the cache.
    setResponseHeader(
      "Netlify-CDN-Cache-Control",
      "public, durable, s-maxage=86400, stale-while-revalidate=604800",
    );
    setResponseHeader("Netlify-Vary", "query=payload");

    return response.json();
  },
);

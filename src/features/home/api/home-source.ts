import { FIRST_PAGE } from "@/config/constants";
import type { HomeDetails, HomeTitle } from "@/features/home/types";
import { titleKey } from "@/features/home/utils/home-details";
import {
  REGION,
  upcomingMoviesParams,
} from "@/features/movies/utils/list-params";
import type { TMDBListResponse } from "@/lib/tmdb/types/api";
import type {
  Movie,
  Person,
  TrendingResult,
  TvShow,
} from "@/lib/tmdb/types/model";
import { tmdbFetch } from "@/lib/tmdb/utils/tmdb-fetch";
import type { TMDBFetchOptions } from "@/lib/tmdb/utils/tmdb-fetch";
import { forEachLimited } from "@/utils/for-each-limited";

const MAX_PARALLEL_REQUESTS = 10;
const MIN_TV_VOTES = 1500;
const ONE_PAGE = [FIRST_PAGE];
const TWO_PAGES = [FIRST_PAGE, FIRST_PAGE + 1];

type ListOptions = Required<Pick<TMDBFetchOptions, "params">> & {
  pages: number[];
};

type Fetched<T> = {
  data: T;
  isComplete: boolean;
};

async function fetchPages<T>(
  path: string,
  { params, pages }: ListOptions,
  signal: AbortSignal,
): Promise<Fetched<T[]>> {
  const results = await Promise.allSettled(
    pages.map((page) =>
      tmdbFetch<TMDBListResponse<T>>(path, {
        params: { ...params, page },
        signal,
      }),
    ),
  );

  return {
    data: results.flatMap((result) =>
      result.status === "fulfilled" ? result.value.results : [],
    ),
    isComplete: results.every((result) => result.status === "fulfilled"),
  };
}

export async function fetchHomeLists(now: Date, signal: AbortSignal) {
  const [trending, nowPlaying, upcoming, bestRatedTv, people] =
    await Promise.all([
      tmdbFetch<TMDBListResponse<TrendingResult>>("/3/trending/all/day", {
        signal,
      }),
      fetchPages<Movie>(
        "/3/movie/now_playing",
        { params: { region: REGION }, pages: TWO_PAGES },
        signal,
      ),
      fetchPages<Movie>(
        "/3/discover/movie",
        { params: upcomingMoviesParams(now), pages: ONE_PAGE },
        signal,
      ),
      fetchPages<TvShow>(
        "/3/discover/tv",
        {
          params: {
            sort_by: "vote_average.desc",
            "vote_count.gte": MIN_TV_VOTES,
          },
          pages: TWO_PAGES,
        },
        signal,
      ),
      fetchPages<Person>(
        "/3/trending/person/day",
        { params: {}, pages: TWO_PAGES },
        signal,
      ),
    ]);

  return {
    trending: trending.results,
    nowPlaying: nowPlaying.data,
    upcoming: upcoming.data,
    bestRatedTv: bestRatedTv.data,
    people: people.data,
    isComplete: [nowPlaying, upcoming, bestRatedTv, people].every(
      (list) => list.isComplete,
    ),
  };
}

export async function fetchHomeDetails(
  titles: Pick<HomeTitle, "media_type" | "id">[],
  signal: AbortSignal,
): Promise<Fetched<Map<string, HomeDetails>>> {
  const unique = new Map(titles.map((title) => [titleKey(title), title]));
  const details = new Map<string, HomeDetails>();

  await forEachLimited(
    [...unique],
    MAX_PARALLEL_REQUESTS,
    async ([key, { media_type, id }]) => {
      if (signal.aborted) {
        return;
      }

      try {
        details.set(
          key,
          await tmdbFetch<HomeDetails>(`/3/${media_type}/${id}`, {
            params: {
              append_to_response: "images,videos",
              include_image_language: "null",
            },
            signal,
          }),
        );
      } catch {
        details.delete(key);
      }
    },
  );

  return { data: details, isComplete: details.size === unique.size };
}

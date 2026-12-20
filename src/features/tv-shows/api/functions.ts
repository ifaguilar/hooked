import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { toTvShowListItem } from "@/features/media/utils/cards";
import { toTvShowPage } from "@/features/media/utils/media-page";
import type { TvShow, TvShowDetails } from "@/lib/tmdb/types/model";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch, tmdbFetchList } from "@/lib/tmdb/utils/tmdb-fetch";

export const getPopularTvShows = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/tv/popular", {
      ...data,
      toItem: (tvShow: TvShow) => ({
        ...toTvShowListItem(tvShow),
        overview: tvShow.overview,
      }),
    });
  });

export const getAiringTodayTvShows = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/tv/airing_today", {
      ...data,
      toItem: toTvShowListItem,
    });
  });

export const getOnTheAirTvShows = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/tv/on_the_air", {
      ...data,
      toItem: toTvShowListItem,
    });
  });

export const getTopRatedTvShows = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/tv/top_rated", {
      ...data,
      toItem: toTvShowListItem,
    });
  });

export const getTvShowDetails = createServerFn()
  .validator(z.strictObject({ tvShowId: TMDBIdSchema }))
  .handler(async ({ data }) => {
    const tvShow = await tmdbFetch<TvShowDetails>(`/3/tv/${data.tvShowId}`, {
      params: { append_to_response: "credits,videos,similar" },
    });

    return toTvShowPage(tvShow);
  });

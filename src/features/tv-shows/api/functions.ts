import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { fetchTrendingTitles } from "@/features/media/api/trending";
import { toTvShowListItem } from "@/features/media/utils/cards";
import { toTvShowPage } from "@/features/media/utils/media-page";
import {
  recommendedTvShows,
  toSuggestions,
} from "@/features/media/utils/suggestions";
import type { TvShow, TvShowDetails } from "@/lib/tmdb/types/model";
import { IMAGE_LANGUAGES } from "@/lib/tmdb/utils/constants";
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
      params: {
        append_to_response:
          "images,videos,aggregate_credits,recommendations,watch/providers",
        include_image_language: IMAGE_LANGUAGES,
      },
    });

    const suggestions = await toSuggestions(
      recommendedTvShows(tvShow.recommendations.results),
      { type: "tv", id: tvShow.id },
      fetchTrendingTitles,
    );

    return toTvShowPage(tvShow, suggestions, new Date());
  });

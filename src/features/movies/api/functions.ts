import { isNotFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { fetchTrendingTitles } from "@/features/media/api/trending";
import { toMovieListItem, withYearOnly } from "@/features/media/utils/cards";
import { toCollection } from "@/features/media/utils/collection";
import { toMoviePage } from "@/features/media/utils/media-page";
import {
  recommendedMovies,
  toSuggestions,
} from "@/features/media/utils/suggestions";
import type {
  Movie,
  MovieCollection,
  MovieDetails,
} from "@/lib/tmdb/types/model";
import { IMAGE_LANGUAGES } from "@/lib/tmdb/utils/constants";
import { dayAfter, newYorkDate } from "@/lib/tmdb/utils/dates";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch, tmdbFetchList } from "@/lib/tmdb/utils/tmdb-fetch";

const REGION = "US";
const CINEMA_RELEASES = "2|3";

export const getNowPlayingMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/movie/now_playing", {
      ...data,
      params: { region: REGION },
      toItem: toMovieListItem,
    });
  });

export const getPopularMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/movie/popular", {
      ...data,
      toItem: (movie: Movie) =>
        withYearOnly(
          { ...toMovieListItem(movie), overview: movie.overview },
          movie.release_date,
        ),
    });
  });

export const getTopRatedMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/movie/top_rated", {
      ...data,
      toItem: toMovieListItem,
    });
  });

export const getUpcomingMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    const tomorrow = dayAfter(newYorkDate(new Date()));

    return tmdbFetchList("/3/discover/movie", {
      ...data,
      params: {
        region: REGION,
        with_release_type: CINEMA_RELEASES,
        "release_date.gte": tomorrow,
        "primary_release_date.gte": tomorrow,
        sort_by: "popularity.desc",
      },
      toItem: toMovieListItem,
    });
  });

async function fetchCollection(
  id: number | undefined,
): Promise<MovieCollection | undefined> {
  if (!id) {
    return undefined;
  }

  try {
    return await tmdbFetch<MovieCollection>(`/3/collection/${id}`);
  } catch (error) {
    if (isNotFound(error)) {
      return undefined;
    }

    throw error;
  }
}

export const getMovieDetails = createServerFn()
  .validator(z.strictObject({ movieId: TMDBIdSchema }))
  .handler(async ({ data }) => {
    const movie = await tmdbFetch<MovieDetails>(`/3/movie/${data.movieId}`, {
      params: {
        append_to_response:
          "images,videos,credits,recommendations,release_dates,watch/providers",
        include_image_language: IMAGE_LANGUAGES,
      },
    });

    const collection = await fetchCollection(movie.belongs_to_collection?.id);
    const collectionIds = new Set(collection?.parts.map(({ id }) => id));
    const suggestions = await toSuggestions(
      recommendedMovies(movie.recommendations.results, collectionIds),
      { type: "movie", id: movie.id },
      fetchTrendingTitles,
    );

    return toMoviePage(
      movie,
      toCollection(collection),
      suggestions,
      new Date(),
    );
  });

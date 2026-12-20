import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { toMovieListItem } from "@/features/media/utils/cards";
import { toMoviePage } from "@/features/media/utils/media-page";
import type { Movie, MovieDetails } from "@/lib/tmdb/types/model";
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
      toItem: (movie: Movie) => ({
        ...toMovieListItem(movie),
        overview: movie.overview,
      }),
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

export const getMovieDetails = createServerFn()
  .validator(z.strictObject({ movieId: TMDBIdSchema }))
  .handler(async ({ data }) => {
    const movie = await tmdbFetch<MovieDetails>(`/3/movie/${data.movieId}`, {
      params: { append_to_response: "credits,videos,similar" },
    });

    return toMoviePage(movie);
  });

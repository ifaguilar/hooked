import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { toMovieListItem } from "@/features/media/utils/cards";
import { toMoviePage } from "@/features/media/utils/media-page";
import type { Movie, MovieDetails } from "@/lib/tmdb/types/model";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch, tmdbFetchList } from "@/lib/tmdb/utils/tmdb-fetch";

export const getNowPlayingMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/movie/now_playing", {
      ...data,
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
    return tmdbFetchList("/3/movie/upcoming", {
      ...data,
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

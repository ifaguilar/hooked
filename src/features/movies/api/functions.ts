import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { toMoviePage } from "@/features/media/utils/media-page";
import type { Movie, MovieDetails } from "@/lib/tmdb/types/model";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch, tmdbFetchList } from "@/lib/tmdb/utils/tmdb-fetch";

export const getNowPlayingMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList<Movie>("/3/movie/now_playing", data);
  });

export const getPopularMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList<Movie>("/3/movie/popular", data);
  });

export const getTopRatedMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList<Movie>("/3/movie/top_rated", data);
  });

export const getUpcomingMovies = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList<Movie>("/3/movie/upcoming", data);
  });

export const getMovieDetails = createServerFn()
  .validator(z.strictObject({ movieId: TMDBIdSchema }))
  .handler(async ({ data }) => {
    const movie = await tmdbFetch<MovieDetails>(`/3/movie/${data.movieId}`, {
      params: { append_to_response: "credits,videos,similar" },
    });

    return toMoviePage(movie);
  });

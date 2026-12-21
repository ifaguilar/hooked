import type { MediaCardItem, MediaSuggestions } from "@/features/media/types";
import {
  toMovieCard,
  toTvShowCard,
  withYearOnly,
} from "@/features/media/utils/cards";
import type {
  MediaType,
  Movie,
  TrendingResult,
  TvShow,
} from "@/lib/tmdb/types/model";

const MIN_RATING = 6.2;
const MIN_SUGGESTIONS = 4;
const MAX_SUGGESTIONS = 10;

type CurrentTitle = { type: MediaType; id: number };

function withoutRating(card: MediaCardItem): MediaCardItem {
  return { ...card, rating: undefined };
}

function toMovieSuggestion(movie: Movie): MediaCardItem {
  return withoutRating(withYearOnly(toMovieCard(movie), movie.release_date));
}

function toTvShowSuggestion(tvShow: TvShow): MediaCardItem {
  return withoutRating(
    withYearOnly(toTvShowCard(tvShow), tvShow.first_air_date),
  );
}

function isRecommended(title: Movie | TvShow): boolean {
  return title.vote_average >= MIN_RATING && Boolean(title.poster_path);
}

export function recommendedMovies(
  movies: Movie[],
  excludedIds: ReadonlySet<number>,
): MediaCardItem[] {
  return movies
    .filter((movie) => isRecommended(movie) && !excludedIds.has(movie.id))
    .map(toMovieSuggestion);
}

export function recommendedTvShows(tvShows: TvShow[]): MediaCardItem[] {
  return tvShows.filter(isRecommended).map(toTvShowSuggestion);
}

function toTrendingCards(
  results: TrendingResult[],
  current: CurrentTitle | undefined,
): MediaCardItem[] {
  return results
    .flatMap((result) => {
      if (result.media_type === "movie") {
        return [toMovieSuggestion(result)];
      }

      return result.media_type === "tv" ? [toTvShowSuggestion(result)] : [];
    })
    .filter(({ type, id }) => type !== current?.type || id !== current.id);
}

export async function toSuggestions(
  recommended: MediaCardItem[],
  current: CurrentTitle | undefined,
  fetchTrending: () => Promise<TrendingResult[]>,
): Promise<MediaSuggestions> {
  if (recommended.length >= MIN_SUGGESTIONS) {
    return {
      title: "More like this",
      items: recommended.slice(0, MAX_SUGGESTIONS),
    };
  }

  return {
    title: "Trending today",
    items: toTrendingCards(await fetchTrending(), current).slice(
      0,
      MAX_SUGGESTIONS,
    ),
  };
}

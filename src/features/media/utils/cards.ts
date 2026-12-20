import type { MediaCardItem, MediaListItem } from "@/features/media/types";
import type { MediaType, Movie, TvShow } from "@/lib/tmdb/types/model";
import { formatReleaseDate } from "@/lib/tmdb/utils/dates";
import { firstGenreName } from "@/lib/tmdb/utils/genres";
import { formatMediaYear, formatVoteAverage } from "@/utils/format";

export const MIN_VOTES = 20;

type CardSource = {
  type: MediaType;
  id: number;
  title: string;
  date: string | undefined;
  posterPath: string | null;
  voteAverage: number | undefined;
  voteCount: number | undefined;
};

export function toMediaCard({
  type,
  id,
  title,
  date,
  posterPath,
  voteAverage = 0,
  voteCount = 0,
}: CardSource): MediaCardItem {
  return {
    type,
    id,
    title,
    posterPath: posterPath ?? undefined,
    rating: voteCount >= MIN_VOTES ? formatVoteAverage(voteAverage) : undefined,
    date: formatReleaseDate(date, new Date()),
  };
}

export function toMovieCard(movie: Movie): MediaCardItem {
  return toMediaCard({
    type: "movie",
    id: movie.id,
    title: movie.title,
    date: movie.release_date,
    posterPath: movie.poster_path,
    voteAverage: movie.vote_average,
    voteCount: movie.vote_count,
  });
}

export function toTvShowCard(tvShow: TvShow): MediaCardItem {
  return toMediaCard({
    type: "tv",
    id: tvShow.id,
    title: tvShow.name,
    date: tvShow.first_air_date,
    posterPath: tvShow.poster_path,
    voteAverage: tvShow.vote_average,
    voteCount: tvShow.vote_count,
  });
}

export function withYearOnly<T extends MediaCardItem>(
  card: T,
  date: string | undefined,
): T {
  return { ...card, date: formatMediaYear(date) ?? undefined };
}

function wideCardFields({ backdrop_path, genre_ids }: Movie | TvShow) {
  return {
    backdropPath: backdrop_path ?? undefined,
    genre: firstGenreName(genre_ids),
  };
}

export function toMovieListItem(movie: Movie): MediaListItem {
  return { ...toMovieCard(movie), ...wideCardFields(movie) };
}

export function toTvShowListItem(tvShow: TvShow): MediaListItem {
  return { ...toTvShowCard(tvShow), ...wideCardFields(tvShow) };
}

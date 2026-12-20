import { MINUTES_PER_HOUR } from "@/config/constants";
import type {
  MediaCollection,
  MediaPage,
  MediaSuggestions,
} from "@/features/media/types";
import { MIN_VOTES } from "@/features/media/utils/cards";
import {
  hasEnded,
  toMovieFacts,
  toTvShowFacts,
} from "@/features/media/utils/facts";
import { toPictures } from "@/features/media/utils/pictures";
import { movieReleaseDate } from "@/features/media/utils/release-date";
import { toSeasons } from "@/features/media/utils/seasons";
import { toVideos } from "@/features/media/utils/videos";
import type {
  CastMember,
  MovieDetails,
  SeriesCastMember,
  TvShowDetails,
} from "@/lib/tmdb/types/model";
import { isUpcoming } from "@/lib/tmdb/utils/dates";
import { genreNames } from "@/lib/tmdb/utils/genres";
import { countLabel, formatMediaYear, formatVoteAverage } from "@/utils/format";

const MAX_CAST = 14;

function movieLength(runtime: number | null): string | undefined {
  if (!runtime) {
    return undefined;
  }

  const hours = Math.floor(runtime / MINUTES_PER_HOUR);
  const minutes = runtime % MINUTES_PER_HOUR;

  return [hours && `${hours}h`, minutes && `${minutes}m`]
    .filter(Boolean)
    .join(" ");
}

function tvShowYears(tvShow: TvShowDetails, now: Date): string | undefined {
  const first = formatMediaYear(tvShow.first_air_date);

  if (!first || isUpcoming(tvShow.first_air_date, now)) {
    return first ?? undefined;
  }

  if (!hasEnded(tvShow)) {
    return `${first}–present`;
  }

  const last = formatMediaYear(tvShow.last_air_date);

  return last && last !== first ? `${first}–${last}` : first;
}

function toMovieCast(cast: CastMember[]): MediaPage["cast"] {
  return cast.slice(0, MAX_CAST).map((member) => ({
    creditId: member.credit_id,
    personId: member.id,
    name: member.name,
    character: member.character,
    profilePath: member.profile_path ?? undefined,
  }));
}

function toTvShowCast(cast: SeriesCastMember[]): MediaPage["cast"] {
  return cast.slice(0, MAX_CAST).map((member) => {
    const [role] = member.roles.toSorted(
      (a, b) => b.episode_count - a.episode_count,
    );

    return {
      creditId: role?.credit_id ?? String(member.id),
      personId: member.id,
      name: member.name,
      character: role?.character ?? "",
      profilePath: member.profile_path ?? undefined,
    };
  });
}

function sharedFields(details: MovieDetails | TvShowDetails, title: string) {
  return {
    id: details.id,
    title,
    rating:
      details.vote_count >= MIN_VOTES
        ? formatVoteAverage(details.vote_average)
        : undefined,
    tagline: details.tagline || undefined,
    overview: details.overview || undefined,
    genres: genreNames(details.genres),
    posterPath: details.poster_path ?? undefined,
    ...toPictures(details),
    hasServices: Object.keys(details["watch/providers"].results).length > 0,
    videos: toVideos(details.videos.results, title),
  };
}

export function toMoviePage(
  movie: MovieDetails,
  collection: MediaCollection | undefined,
  suggestions: MediaSuggestions,
  now: Date,
): MediaPage {
  return {
    type: "movie",
    ...sharedFields(movie, movie.title),
    year: formatMediaYear(movieReleaseDate(movie, now).date) ?? undefined,
    length: movieLength(movie.runtime),
    facts: toMovieFacts(movie, now),
    seasons: [],
    cast: toMovieCast(movie.credits.cast),
    collection,
    suggestions,
  };
}

export function toTvShowPage(
  tvShow: TvShowDetails,
  suggestions: MediaSuggestions,
  now: Date,
): MediaPage {
  return {
    type: "tv",
    ...sharedFields(tvShow, tvShow.name),
    year: tvShowYears(tvShow, now),
    length:
      tvShow.number_of_seasons > 0
        ? countLabel(tvShow.number_of_seasons, "season")
        : undefined,
    facts: toTvShowFacts(tvShow, now),
    seasons: toSeasons(tvShow.seasons, now),
    cast: toTvShowCast(tvShow.aggregate_credits.cast),
    suggestions,
  };
}

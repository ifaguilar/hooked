import { MINUTES_PER_HOUR } from "@/config/constants";
import type { MediaCardItem, MediaPage } from "@/features/media/types";
import type {
  CastMember,
  Movie,
  MovieDetails,
  TvShow,
  TvShowDetails,
  VideoResult,
} from "@/lib/tmdb/types/model";
import { formatMediaYear, formatVoteAverage, toHttpUrl } from "@/utils/format";

const MAX_CAST = 20;

const TMDB_LANGUAGE_CODES: Record<string, string> = { cn: "yue" };

const LANGUAGE_NAMES = new Intl.DisplayNames("en", { type: "language" });
const VOTE_COUNT_FORMAT = new Intl.NumberFormat("en", { notation: "compact" });

function formatLanguage(code: string): string {
  try {
    return (
      LANGUAGE_NAMES.of(TMDB_LANGUAGE_CODES[code] ?? code) ?? code.toUpperCase()
    );
  } catch {
    return code.toUpperCase();
  }
}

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

function tvShowLength(
  seasons: number,
  episodeRunTime: number[],
): string | undefined {
  const [minutes] = episodeRunTime;
  const parts = [
    seasons > 0 && `${seasons} ${seasons === 1 ? "Season" : "Seasons"}`,
    minutes && `${minutes}m / ep`,
  ].filter(Boolean);

  return parts.length > 0 ? parts.join(" · ") : undefined;
}

function toCast(cast: CastMember[]): MediaPage["cast"] {
  return cast.slice(0, MAX_CAST).map((member) => ({
    creditId: member.credit_id,
    personId: member.id,
    name: member.name,
    character: member.character,
    profilePath: member.profile_path ?? undefined,
  }));
}

function toTrailers(videos: VideoResult[]): MediaPage["trailers"] {
  return videos
    .filter((video) => video.site === "YouTube" && video.type === "Trailer")
    .map(({ id, key, name }) => ({ id, key, name }));
}

function toMovieCard(movie: Movie): MediaCardItem {
  const { id, title, release_date, poster_path, vote_average } = movie;

  return {
    type: "movie",
    media: { id, title, release_date, poster_path, vote_average },
  };
}

function toTvShowCard(tvShow: TvShow): MediaCardItem {
  const { id, name, first_air_date, poster_path, vote_average } = tvShow;

  return {
    type: "tv",
    media: { id, name, first_air_date, poster_path, vote_average },
  };
}

function sharedFields(details: MovieDetails | TvShowDetails) {
  return {
    rating: formatVoteAverage(details.vote_average),
    tagline: details.tagline || undefined,
    overview: details.overview,
    genres: details.genres.map((genre) => genre.name),
    backdropPath: details.backdrop_path ?? undefined,
    posterPath: details.poster_path ?? undefined,
    status: details.status || undefined,
    language: formatLanguage(details.original_language),
    votes: VOTE_COUNT_FORMAT.format(details.vote_count),
    homepage: toHttpUrl(details.homepage),
    cast: toCast(details.credits.cast),
    trailers: toTrailers(details.videos.results),
  };
}

export function toMoviePage(movie: MovieDetails): MediaPage {
  return {
    type: "movie",
    title: movie.title,
    year: formatMediaYear(movie.release_date) ?? undefined,
    length: movieLength(movie.runtime),
    ...sharedFields(movie),
    similar: movie.similar.results.map(toMovieCard),
  };
}

export function toTvShowPage(tvShow: TvShowDetails): MediaPage {
  return {
    type: "tv",
    title: tvShow.name,
    year: formatMediaYear(tvShow.first_air_date) ?? undefined,
    length: tvShowLength(tvShow.number_of_seasons, tvShow.episode_run_time),
    ...sharedFields(tvShow),
    similar: tvShow.similar.results.map(toTvShowCard),
  };
}

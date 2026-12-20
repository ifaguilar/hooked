import type { HomeTitle, NewTrailer } from "@/features/home/types";
import { titleKey } from "@/features/home/utils/home-details";
import type { DetailsByTitle } from "@/features/home/utils/home-details";
import type { MediaListItem } from "@/features/media/types";
import { MIN_VOTES, toMovieListItem } from "@/features/media/utils/cards";
import { largePictures } from "@/features/media/utils/pictures";
import { latestOfficialTrailer } from "@/features/media/utils/videos";
import type { Movie } from "@/lib/tmdb/types/model";
import {
  formatLongDate,
  formatMonthAndDay,
  monthsFrom,
  newYorkDate,
  parseTMDBDate,
} from "@/lib/tmdb/utils/dates";

const MAX_IN_CINEMAS = 10;
const RECENT_MONTHS = 6;
const MAX_TRAILERS = 5;
const MAX_COMING_SOON = 8;
const MONTHS_WITHOUT_YEAR = 11;

export function toInCinemas(
  movies: Movie[],
  trending: HomeTitle[],
  now: Date,
): MediaListItem[] {
  const today = newYorkDate(now);
  const oldest = monthsFrom(today, -RECENT_MONTHS);
  const trendingKeys = new Set(trending.map(titleKey));
  const unique = new Map(movies.map((movie) => [movie.id, movie]));

  return [...unique.values()]
    .filter((movie) => {
      const released = parseTMDBDate(movie.release_date);

      return (
        released &&
        released >= oldest &&
        released <= today &&
        movie.vote_count >= MIN_VOTES &&
        movie.poster_path &&
        !trendingKeys.has(titleKey({ media_type: "movie", id: movie.id }))
      );
    })
    .slice(0, MAX_IN_CINEMAS)
    .map(toMovieListItem);
}

export function toNewTrailers(
  upcoming: Movie[],
  detailsByTitle: DetailsByTitle,
): NewTrailer[] {
  return upcoming
    .flatMap(({ id, title }) => {
      const details = detailsByTitle.get(titleKey({ media_type: "movie", id }));

      if (!details) {
        return [];
      }

      const [main, second] = largePictures(details);
      const trailer = latestOfficialTrailer(details.videos.results, title);

      return main && trailer
        ? [{ movieId: id, title, picturePath: second ?? main, ...trailer }]
        : [];
    })
    .toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, MAX_TRAILERS)
    .map(({ movieId, title, picturePath, video }) => ({
      movieId,
      title,
      picturePath,
      video,
    }));
}

function formatSoonDate(value: string, now: Date): string | undefined {
  const date = parseTMDBDate(value);

  if (!date) {
    return undefined;
  }

  return date > monthsFrom(newYorkDate(now), MONTHS_WITHOUT_YEAR)
    ? formatLongDate(date)
    : formatMonthAndDay(date);
}

function toSoonCard(movie: Movie, now: Date): MediaListItem {
  return {
    ...toMovieListItem(movie),
    date: formatSoonDate(movie.release_date, now),
  };
}

export function toComingSoon(upcoming: Movie[], now: Date): MediaListItem[] {
  return upcoming
    .filter((movie) => movie.poster_path)
    .toSorted((a, b) => a.release_date.localeCompare(b.release_date))
    .slice(0, MAX_COMING_SOON)
    .map((movie) => toSoonCard(movie, now));
}

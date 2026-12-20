import type { MovieDetails } from "@/lib/tmdb/types/model";
import { isUpcoming } from "@/lib/tmdb/utils/dates";

const COUNTRY = "US";
const LIMITED_RELEASE = 2;
const WIDE_RELEASE = 3;
const CINEMA_RELEASES = new Set([LIMITED_RELEASE, WIDE_RELEASE]);

function firstCinemaDate({ release_dates }: MovieDetails): string | undefined {
  const country = release_dates.results.find(
    (result) => result.iso_3166_1 === COUNTRY,
  );

  return country?.release_dates
    .filter((release) => CINEMA_RELEASES.has(release.type))
    .map((release) => release.release_date.split("T")[0])
    .toSorted()[0];
}

export function movieReleaseDate(movie: MovieDetails, now: Date) {
  const upcoming = isUpcoming(movie.release_date, now);

  return {
    upcoming,
    date: (upcoming && firstCinemaDate(movie)) || movie.release_date,
  };
}

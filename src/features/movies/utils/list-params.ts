import { dayAfter, newYorkDate } from "@/lib/tmdb/utils/dates";

export const REGION = "US";

const CINEMA_RELEASES = "2|3";

export function upcomingMoviesParams(now: Date) {
  const tomorrow = dayAfter(newYorkDate(now));

  return {
    region: REGION,
    with_release_type: CINEMA_RELEASES,
    "release_date.gte": tomorrow,
    "primary_release_date.gte": tomorrow,
    sort_by: "popularity.desc",
  };
}

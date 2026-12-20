import {
  HOURS_PER_DAY,
  MINUTES_PER_HOUR,
  MS_PER_SECOND,
  SECONDS_PER_MINUTE,
} from "@/config/constants";
import type { HomeTitle } from "@/features/home/types";
import { titleKey } from "@/features/home/utils/home-details";
import type { TvShow } from "@/lib/tmdb/types/model";
import { newYorkDate } from "@/lib/tmdb/utils/dates";

const ANIMATION = 16;
const MAX_SHOWS = 6;
const MAX_ANIMATED = 2;
const MS_PER_DAY =
  HOURS_PER_DAY * MINUTES_PER_HOUR * SECONDS_PER_MINUTE * MS_PER_SECOND;

function takeForDay(shows: TvShow[], count: number, day: number): TvShow[] {
  const start = shows.length > 0 ? (day * count) % shows.length : 0;

  return [...shows.slice(start), ...shows.slice(0, start)].slice(0, count);
}

function toTvTitle(show: TvShow): HomeTitle {
  return { ...show, media_type: "tv" };
}

export function pickTvWorthStarting(
  bestRated: TvShow[],
  trending: HomeTitle[],
  now: Date,
): HomeTitle[] {
  const day = Math.floor(newYorkDate(now).getTime() / MS_PER_DAY);
  const trendingKeys = new Set(trending.map(titleKey));
  const shows = [
    ...new Map(bestRated.map((show) => [show.id, show])).values(),
  ].filter(({ id }) => !trendingKeys.has(titleKey({ media_type: "tv", id })));
  const animated = shows.filter((show) => show.genre_ids.includes(ANIMATION));
  const others = shows.filter((show) => !show.genre_ids.includes(ANIMATION));
  const animatedCount = Math.max(
    Math.min(MAX_ANIMATED, animated.length),
    MAX_SHOWS - others.length,
  );

  return [
    ...takeForDay(animated, animatedCount, day),
    ...takeForDay(others, MAX_SHOWS - animatedCount, day),
  ]
    .toSorted((a, b) => b.vote_average - a.vote_average)
    .map(toTvTitle);
}

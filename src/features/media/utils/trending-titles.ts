import type { MediaListItem, TrendingTitle } from "@/features/media/types";
import {
  toMovieListItem,
  toTvShowListItem,
  withYearOnly,
} from "@/features/media/utils/cards";
import type { TrendingResult } from "@/lib/tmdb/types/model";

const MIN_VOTES = 50;
const MAX_TRENDING = 10;

export function pickTrendingTitles(results: TrendingResult[]): TrendingTitle[] {
  return results
    .filter((result) => result.media_type !== "person")
    .filter((title) => title.vote_count >= MIN_VOTES)
    .slice(0, MAX_TRENDING);
}

export function toTrendingListItem(title: TrendingTitle): MediaListItem {
  return title.media_type === "movie"
    ? withYearOnly(toMovieListItem(title), title.release_date)
    : withYearOnly(toTvShowListItem(title), title.first_air_date);
}

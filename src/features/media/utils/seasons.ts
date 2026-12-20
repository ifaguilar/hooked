import type { MediaSeason } from "@/features/media/types";
import type { Season } from "@/lib/tmdb/types/model";
import { formatReleaseDate } from "@/lib/tmdb/utils/dates";
import { countLabel, formatVoteAverage } from "@/utils/format";

export function toSeasons(seasons: Season[], now: Date): MediaSeason[] {
  return seasons
    .filter((season) => season.season_number > 0)
    .toSorted((a, b) => b.season_number - a.season_number)
    .map((season) => ({
      id: season.id,
      name: season.name,
      detail: [
        formatReleaseDate(season.air_date, now),
        season.episode_count > 0 && countLabel(season.episode_count, "episode"),
      ]
        .filter(Boolean)
        .join(", "),
      rating:
        season.vote_average > 0
          ? formatVoteAverage(season.vote_average)
          : undefined,
      story: season.overview || undefined,
      posterPath: season.poster_path ?? undefined,
    }));
}

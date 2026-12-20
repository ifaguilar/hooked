import type { HomeDetails, HomeTitle } from "@/features/home/types";
import type { MediaListItem } from "@/features/media/types";
import {
  toMovieListItem,
  toTvShowListItem,
  withYearOnly,
} from "@/features/media/utils/cards";
import { movieLength, tvShowLength } from "@/features/media/utils/length";
import { toPictures } from "@/features/media/utils/pictures";

export type DetailsByTitle = ReadonlyMap<string, HomeDetails>;

export function titleKey({
  media_type,
  id,
}: Pick<HomeTitle, "media_type" | "id">): string {
  return `${media_type}-${id}`;
}

function toListItem(title: HomeTitle): MediaListItem {
  return title.media_type === "movie"
    ? withYearOnly(toMovieListItem(title), title.release_date)
    : withYearOnly(toTvShowListItem(title), title.first_air_date);
}

export function toHomeCard(
  title: HomeTitle,
  details: HomeDetails | undefined,
): MediaListItem {
  const card = toListItem(title);

  if (!details) {
    return card;
  }

  return {
    ...card,
    backdropPath: toPictures(details).picturePath,
    length:
      movieLength(details.runtime) ?? tvShowLength(details.number_of_seasons),
  };
}

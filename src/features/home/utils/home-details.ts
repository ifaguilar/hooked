import type { HomeDetails, HomeTitle } from "@/features/home/types";
import type { MediaListItem } from "@/features/media/types";
import { movieLength, tvShowLength } from "@/features/media/utils/length";
import { toPictures } from "@/features/media/utils/pictures";
import { toTrendingListItem } from "@/features/media/utils/trending-titles";

export type DetailsByTitle = ReadonlyMap<string, HomeDetails>;

export function titleKey({
  media_type,
  id,
}: Pick<HomeTitle, "media_type" | "id">): string {
  return `${media_type}-${id}`;
}

export function toHomeCard(
  title: HomeTitle,
  details: HomeDetails | undefined,
): MediaListItem {
  const card = toTrendingListItem(title);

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

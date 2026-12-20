import type { MediaPage } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

export function mediaPageHeadData(page: MediaPage) {
  return {
    title: page.year ? `${page.title} (${page.year})` : page.title,
    description: page.overview,
    image: getTMDBImageUrl(page.picturePath, "w1280"),
  };
}

export function mediaPagePreview({ picturePath, posterPath }: MediaPage) {
  return picturePath
    ? getTMDBImageUrl(picturePath, "w300")
    : getTMDBImageUrl(posterPath, "w342");
}

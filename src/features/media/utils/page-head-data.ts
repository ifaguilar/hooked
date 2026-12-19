import type { MediaPage } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

export function mediaPageHeadData(page: MediaPage) {
  return {
    title: page.year ? `${page.title} (${page.year})` : page.title,
    description: page.overview || undefined,
    image: getTMDBImageUrl(page.backdropPath, "w1280"),
  };
}

import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";
import { formatMediaYear } from "@/utils/format";

interface MediaWithArtwork {
  overview: string;
  backdrop_path?: string | null;
}

// Only what the page head needs, so the loader doesn't serialize the whole
// details object a second time next to the query cache.
export function mediaPageHeadData(
  title: string,
  date: string | undefined,
  media: MediaWithArtwork,
) {
  const year = formatMediaYear(date);

  return {
    title: year ? `${title} (${year})` : title,
    description: media.overview || undefined,
    image: getTMDBImageUrl(media.backdrop_path ?? undefined, "w1280"),
  };
}

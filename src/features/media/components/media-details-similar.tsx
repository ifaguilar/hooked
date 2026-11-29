import {
  MediaCarousel,
  MediaCarouselSkeleton,
} from "@/features/media/components/media-carousel";
import type { Movie, TvShow } from "@/lib/tmdb/types/model";

/* TODO check repeated type */
type MediaDetailsSimilarProps =
  | { type: "movie"; items: Movie[] }
  | { type: "tv"; items: TvShow[] };

const SIMILAR_LABEL = "More like this";

export function MediaDetailsSimilar(props: MediaDetailsSimilarProps) {
  if (props.items.length === 0) return null;

  return <MediaCarousel {...props} label={SIMILAR_LABEL} />;
}

export function MediaDetailsSimilarSkeleton() {
  return <MediaCarouselSkeleton />;
}

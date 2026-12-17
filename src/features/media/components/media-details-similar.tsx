import {
  MediaCarousel,
  MediaCarouselSkeleton,
} from "@/features/media/components/media-carousel";
import type { MediaCardItem } from "@/features/media/types";
import type { Movie, TvShow } from "@/lib/tmdb/types/model";

type MediaDetailsSimilarProps =
  | { type: "movie"; items: Movie[] }
  | { type: "tv"; items: TvShow[] };

const SIMILAR_LABEL = "More like this";

function toCardItems(props: MediaDetailsSimilarProps): MediaCardItem[] {
  return props.type === "movie"
    ? props.items.map((media) => ({ type: "movie", media }))
    : props.items.map((media) => ({ type: "tv", media }));
}

export function MediaDetailsSimilar(props: MediaDetailsSimilarProps) {
  if (props.items.length === 0) {
    return null;
  }

  return <MediaCarousel items={toCardItems(props)} label={SIMILAR_LABEL} />;
}

export function MediaDetailsSimilarSkeleton() {
  return <MediaCarouselSkeleton />;
}

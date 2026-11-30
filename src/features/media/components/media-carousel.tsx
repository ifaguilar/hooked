import { CardSkeleton } from "@/components/layout/card-skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselOptions } from "@/components/ui/carousel";
import { RESULTS_PER_PAGE, SLIDES_TO_SCROLL } from "@/config/constants";
import { MediaCard } from "@/features/media/components/media-card";
import type { MediaItem } from "@/features/media/types";
import type { Movie, TvShow } from "@/lib/tmdb/types/model";
import { placeholderKeys } from "@/utils/placeholder-keys";

type MediaCarouselProps = (
  | { type: "movie"; items: Movie[] }
  | { type: "tv"; items: TvShow[] }
) & {
  /** Names the carousel region for screen readers, like its heading. */
  label: string;
};

const carouselOptions: Partial<CarouselOptions> = {
  align: "start",
  slidesToScroll: SLIDES_TO_SCROLL,
};

function getMediaItems(props: MediaCarouselProps): MediaItem[] {
  return props.type === "movie"
    ? props.items.map((media) => ({ type: "movie", media }))
    : props.items.map((media) => ({ type: "tv", media }));
}

export function MediaCarousel(props: MediaCarouselProps) {
  const mediaItems = getMediaItems(props);

  return (
    <Carousel opts={carouselOptions} aria-label={props.label}>
      <CarouselContent>
        {mediaItems.map((item) => (
          <CarouselItem key={item.media.id} className="basis-1/2 lg:basis-1/5">
            <MediaCard {...item} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

export function MediaCarouselSkeleton() {
  return (
    <Carousel opts={carouselOptions}>
      <CarouselContent>
        {placeholderKeys(RESULTS_PER_PAGE).map((placeholderKey) => (
          <CarouselItem key={placeholderKey} className="basis-1/2 lg:basis-1/5">
            <CardSkeleton />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

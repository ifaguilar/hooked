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
import type { MediaCardItem } from "@/features/media/types";
import { placeholderKeys } from "@/utils/placeholder-keys";

type MediaCarouselProps = {
  items: MediaCardItem[];
  /** Names the carousel region for screen readers, like its heading. */
  label: string;
};

const carouselOptions: Partial<CarouselOptions> = {
  align: "start",
  slidesToScroll: SLIDES_TO_SCROLL,
};

export function MediaCarousel({ items, label }: MediaCarouselProps) {
  return (
    <Carousel opts={carouselOptions} aria-label={label}>
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem
            key={`${item.type}-${item.media.id}`}
            className="basis-1/2 lg:basis-1/5"
          >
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

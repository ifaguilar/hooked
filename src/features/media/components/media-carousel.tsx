import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselOptions } from "@/components/ui/carousel";
import { SLIDES_TO_SCROLL } from "@/config/constants";
import { MediaCard } from "@/features/media/components/media-card";
import type { MediaCardItem } from "@/features/media/types";

type MediaCarouselProps = {
  items: MediaCardItem[];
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

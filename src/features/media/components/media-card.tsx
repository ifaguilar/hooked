import { Link } from "@tanstack/react-router";

import { CardDetails } from "@/features/media/components/card-details";
import { PosterImage } from "@/features/media/components/poster-image";
import type { MediaCardItem } from "@/features/media/types";
import { mediaLink } from "@/features/media/utils/media-link";

type MediaCardProps = {
  item: MediaCardItem;
  section: string;
  sizes: string;
  priority?: boolean;
};

export function MediaCard({ item, section, sizes, priority }: MediaCardProps) {
  return (
    <Link
      {...mediaLink(item)}
      data-grow={`${section}:${item.type}-${item.id}`}
      className="group block rounded-art"
    >
      <span
        data-grow-picture
        className="relative block aspect-2/3 overflow-hidden rounded-art bg-card"
      >
        <PosterImage
          path={item.posterPath}
          priority={priority}
          sizes={sizes}
          className="transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      </span>
      <span className="relative mt-3.5 block">
        <strong className="block leading-tight font-bold text-balance wrap-break-word">
          {item.title}
        </strong>
        <CardDetails rating={item.rating} date={item.date} note={item.note} />
      </span>
    </Link>
  );
}

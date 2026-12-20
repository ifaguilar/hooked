import { Link } from "@tanstack/react-router";

import { Picture } from "@/components/layout/picture";
import { CardDetails } from "@/features/media/components/card-details";
import type { MediaListItem } from "@/features/media/types";
import { mediaLink } from "@/features/media/utils/media-link";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";

type WideMediaCardProps = {
  item: MediaListItem;
  section: string;
};

export function WideMediaCard({ item, section }: WideMediaCardProps) {
  return (
    <Link
      {...mediaLink(item)}
      data-grow={`${section}:${item.type}-${item.id}`}
      className="group block rounded-art"
    >
      <span className="relative isolate block">
        <Picture
          src={getTMDBImageUrl(item.backdropPath, "w300")}
          fallback={null}
          className="absolute inset-0 -z-10 size-full object-cover opacity-40 blur-3xl saturate-140 contrast-more:hidden forced-colors:hidden"
        />
        <span
          data-grow-picture
          className="relative block aspect-video overflow-hidden rounded-art bg-card"
        >
          <Picture
            src={getTMDBImageUrl(item.backdropPath, "w1280")}
            srcSet={getTMDBImageSrcSet(item.backdropPath, [
              "w300",
              "w780",
              "w1280",
            ])}
            sizes="(min-width: 801px) 46vw, 92vw"
            width={1280}
            height={720}
            fetchPriority="high"
            className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
          />
        </span>
      </span>
      <span className="relative mt-4 block">
        <strong className="block text-2xl leading-tight font-extrabold text-balance wrap-break-word xl:text-3xl">
          {item.title}
        </strong>
        <CardDetails rating={item.rating} date={item.date} genre={item.genre} />
      </span>
    </Link>
  );
}

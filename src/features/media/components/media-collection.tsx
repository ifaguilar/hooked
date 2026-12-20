import { Link } from "@tanstack/react-router";

import { PageSection } from "@/components/layout/page-section";
import { Picture } from "@/components/layout/picture";
import { ScrollRow } from "@/components/layout/scroll-row";
import { SectionHeading } from "@/components/layout/section-heading";
import type {
  CollectionPart,
  MediaCollection as Collection,
} from "@/features/media/types";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

const MAX_SIDE_BY_SIDE = 3;

type MediaCollectionProps = {
  collection: Collection;
  currentId: number;
};

function scrollToStart(item: HTMLLIElement | null) {
  const row = item?.parentElement;

  if (!item || !row) {
    return;
  }

  const padding = Number.parseFloat(getComputedStyle(row).scrollPaddingLeft);

  row.scrollLeft +=
    item.getBoundingClientRect().left -
    row.getBoundingClientRect().left -
    (Number.isNaN(padding) ? 0 : padding);
}

export function MediaCollection({
  collection: { title, parts },
  currentId,
}: MediaCollectionProps) {
  if (parts.length > MAX_SIDE_BY_SIDE) {
    return (
      <ScrollRow title={title}>
        {parts.map((part) => (
          <li
            key={part.id}
            ref={part.id === currentId ? scrollToStart : undefined}
            className="w-64 md:w-105"
          >
            <PartCard part={part} isCurrent={part.id === currentId} />
          </li>
        ))}
      </ScrollRow>
    );
  }

  return (
    <PageSection>
      <SectionHeading title={title} />
      <ol className="grid gap-5 md:grid-cols-3">
        {parts.map((part) => (
          <li key={part.id}>
            <PartCard part={part} isCurrent={part.id === currentId} inList />
          </li>
        ))}
      </ol>
    </PageSection>
  );
}

type PartCardProps = {
  part: CollectionPart;
  isCurrent: boolean;
  inList?: boolean;
};

function PartCard({ part, isCurrent, inList }: PartCardProps) {
  const detail = [part.year, isCurrent && "you are here"]
    .filter(Boolean)
    .join(", ");
  const className = cn(
    "group rounded-art",
    inList
      ? "grid grid-cols-[160px_minmax(0,1fr)] items-center gap-x-4.5 md:block"
      : "block",
  );
  const content = (
    <>
      <span
        data-grow-picture
        className={cn(
          "block aspect-video overflow-hidden rounded-art bg-card",
          isCurrent &&
            "ring-3 ring-primary ring-offset-4 ring-offset-background forced-colors:outline-3",
        )}
      >
        <Picture
          src={getTMDBImageUrl(part.backdropPath, "w780")}
          srcSet={getTMDBImageSrcSet(part.backdropPath, [
            "w300",
            "w780",
            "w1280",
          ])}
          sizes={
            inList
              ? "(min-width: 801px) 30vw, 160px"
              : "(min-width: 801px) 420px, 256px"
          }
          loading="lazy"
          className={cn(
            "size-full object-cover",
            !isCurrent &&
              "transition-transform duration-700 ease-out-soft group-hover:scale-105",
          )}
        />
      </span>
      <span className={cn("block", inList ? "md:mt-3.5" : "mt-3.5")}>
        <strong className="block text-lg leading-tight font-bold text-balance wrap-break-word">
          {part.title}
        </strong>
        {detail ? (
          <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
            {detail.charAt(0).toUpperCase() + detail.slice(1)}
          </span>
        ) : null}
      </span>
    </>
  );

  if (isCurrent) {
    return (
      <div aria-current="page" className={className}>
        {content}
      </div>
    );
  }

  return (
    <Link
      to="/movies/$movieId"
      params={{ movieId: part.id }}
      data-grow={`collection:${part.id}`}
      className={className}
    >
      {content}
    </Link>
  );
}

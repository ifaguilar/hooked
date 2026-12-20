import { Link } from "@tanstack/react-router";

import { PageSection } from "@/components/layout/page-section";
import { Picture } from "@/components/layout/picture";
import { SectionHeading } from "@/components/layout/section-heading";
import { CardDetails } from "@/features/media/components/card-details";
import { mediaLink } from "@/features/media/utils/media-link";
import type { BestKnownTitle } from "@/features/people/types";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

export function PersonBestKnown({ titles }: { titles: BestKnownTitle[] }) {
  return (
    <PageSection>
      <SectionHeading title="Best known for" />
      <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-4 md:gap-x-5 md:gap-y-7">
        {titles.map((title, index) => (
          <li
            key={`${title.type}-${title.id}`}
            className={cn(index === 0 && "col-span-2 md:row-span-2")}
          >
            <BestKnownCard title={title} isLarge={index === 0} />
          </li>
        ))}
      </ul>
    </PageSection>
  );
}

type BestKnownCardProps = {
  title: BestKnownTitle;
  isLarge: boolean;
};

function BestKnownCard({ title, isLarge }: BestKnownCardProps) {
  return (
    <Link
      {...mediaLink(title)}
      data-grow={`best-known:${title.type}-${title.id}`}
      className="group block rounded-art"
    >
      <span
        data-grow-picture
        className="block aspect-video overflow-hidden rounded-art bg-card"
      >
        <Picture
          src={getTMDBImageUrl(title.backdropPath, "w780")}
          srcSet={getTMDBImageSrcSet(title.backdropPath, [
            "w300",
            "w780",
            "w1280",
          ])}
          sizes={
            isLarge
              ? "(min-width: 801px) 46vw, 92vw"
              : "(min-width: 801px) 22vw, 45vw"
          }
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      </span>
      <span className="mt-3.5 block">
        <strong
          className={cn(
            "block leading-tight font-bold text-balance wrap-break-word",
            isLarge && "text-2xl font-extrabold",
          )}
        >
          {title.title}
        </strong>
        <CardDetails note={title.note} />
      </span>
    </Link>
  );
}

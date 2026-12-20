import { Link } from "@tanstack/react-router";

import { PageSection } from "@/components/layout/page-section";
import { Picture } from "@/components/layout/picture";
import { SectionHeading } from "@/components/layout/section-heading";
import { SeeAllLink } from "@/components/layout/see-all-link";
import { CardDetails } from "@/features/media/components/card-details";
import type { MediaListItem } from "@/features/media/types";
import { mediaLink } from "@/features/media/utils/media-link";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";

export function TvWorthStarting({ tvShows }: { tvShows: MediaListItem[] }) {
  return (
    <PageSection>
      <SectionHeading title="TV worth starting">
        <SeeAllLink to="/tv-shows/top-rated" list="top rated TV shows" />
      </SectionHeading>
      <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-3 md:gap-x-5 md:gap-y-9">
        {tvShows.map((tvShow) => (
          <li key={tvShow.id}>
            <Link
              {...mediaLink(tvShow)}
              data-grow={`worth-starting:${tvShow.id}`}
              className="group block rounded-art"
            >
              <span
                data-grow-picture
                className="block aspect-video overflow-hidden rounded-art bg-card"
              >
                <Picture
                  src={getTMDBImageUrl(tvShow.backdropPath, "w780")}
                  srcSet={getTMDBImageSrcSet(tvShow.backdropPath, [
                    "w300",
                    "w780",
                    "w1280",
                  ])}
                  sizes="(min-width: 801px) 30vw, 45vw"
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </span>
              <span className="mt-3.5 block">
                <strong className="block leading-tight font-bold text-balance wrap-break-word md:text-lg">
                  {tvShow.title}
                </strong>
                <CardDetails
                  rating={tvShow.rating}
                  length={tvShow.length}
                  genre={tvShow.genre}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}

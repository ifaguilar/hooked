import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { PageSection } from "@/components/layout/page-section";
import { Picture } from "@/components/layout/picture";
import { SectionHeading } from "@/components/layout/section-heading";
import { Glow } from "@/features/media/components/glow";
import { PosterImage } from "@/features/media/components/poster-image";
import { Rating } from "@/features/media/components/rating";
import type { MediaListItem } from "@/features/media/types";
import { mediaLink } from "@/features/media/utils/media-link";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

export function TrendingChart({ titles }: { titles: MediaListItem[] }) {
  const [shown, setShown] = useState(0);
  const preview = titles[shown];

  if (!preview) {
    return null;
  }

  return (
    <PageSection className="isolate">
      <SectionHeading title="Trending today" />
      <div className="grid gap-7 md:grid-cols-3 xl:grid-cols-5 xl:gap-16">
        <div
          key={`${preview.type}-${preview.id}`}
          aria-hidden
          className="appear relative hidden self-start md:block xl:col-span-2"
        >
          <Glow src={getTMDBImageUrl(preview.posterPath, "w342")} />
          <span className="block aspect-2/3 overflow-hidden rounded-frame bg-card">
            <PosterImage
              path={preview.posterPath}
              kind="large"
              sizes="(min-width: 1280px) 500px, 34vw"
            />
          </span>
        </div>

        <ol className="grid auto-rows-fr md:col-span-2 xl:col-span-3">
          {titles.map((title, index) => (
            <li key={`${title.type}-${title.id}`}>
              <Link
                {...mediaLink(title)}
                data-grow={`chart:${title.type}-${title.id}`}
                data-shown={index === shown || undefined}
                onPointerEnter={() => setShown(index)}
                onFocus={() => setShown(index)}
                className="flex h-full flex-wrap content-center items-center gap-3 rounded-control py-2 transition-colors md:px-2.5 md:py-1.5 md:data-shown:bg-card xl:gap-4.5 xl:px-3.5 xl:py-2"
              >
                <span className="w-9 shrink-0 text-3xl leading-none font-extrabold tabular-nums">
                  {index + 1}
                </span>
                <span
                  data-grow-picture
                  className="block aspect-video w-20 shrink-0 overflow-hidden rounded-lg bg-card xl:w-24"
                >
                  <Picture
                    src={getTMDBImageUrl(title.backdropPath, "w300")}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1 basis-24">
                  <strong className="block text-lg leading-tight font-bold text-balance wrap-break-word">
                    {title.title}
                  </strong>
                  <span className="mt-0.5 block text-sm text-muted-foreground md:max-xl:hidden">
                    {[title.date, title.genre].filter(Boolean).join(", ")}
                  </span>
                </span>
                {title.rating ? <Rating value={title.rating} /> : null}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </PageSection>
  );
}

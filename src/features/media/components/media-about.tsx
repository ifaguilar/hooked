import type { ReactNode } from "react";

import { PageSection } from "@/components/layout/page-section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Glow } from "@/features/media/components/glow";
import { MediaFacts } from "@/features/media/components/media-facts";
import { PosterImage } from "@/features/media/components/poster-image";
import type { MediaPage } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

type MediaAboutProps = {
  page: MediaPage;
  watch: ReactNode;
};

export function MediaAbout({ page, watch }: MediaAboutProps) {
  if (!watch && page.facts.length === 0) {
    return null;
  }

  return (
    <div className="grid items-start gap-8 md:grid-cols-[30vw_minmax(0,1fr)] md:gap-[6vw] xl:grid-cols-[minmax(0,400px)_minmax(0,1fr)] xl:items-center">
      <div className="relative isolate hidden md:block">
        <Glow src={getTMDBImageUrl(page.posterPath, "w342")} />
        <div className="aspect-2/3 overflow-hidden rounded-frame bg-card">
          <PosterImage
            path={page.posterPath}
            sizes="(min-width: 1280px) 400px, 30vw"
          />
        </div>
      </div>

      <div className="relative flex min-w-0 flex-col gap-14">
        {watch}
        {page.facts.length > 0 ? (
          <PageSection>
            <SectionHeading title="Details" />
            <MediaFacts
              facts={page.facts}
              className="grid grid-cols-2 gap-x-8 gap-y-6 xl:grid-cols-3"
            />
          </PageSection>
        ) : null}
      </div>
    </div>
  );
}

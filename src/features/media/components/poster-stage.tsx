import type { ReactNode } from "react";

import { Glow } from "@/features/media/components/glow";
import { MediaFacts } from "@/features/media/components/media-facts";
import { MediaSummary } from "@/features/media/components/media-summary";
import { MediaTitle } from "@/features/media/components/media-title";
import { PosterImage } from "@/features/media/components/poster-image";
import type { MediaPage } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

type PosterStageProps = {
  page: MediaPage;
  actions: ReactNode;
};

export function PosterStage({ page, actions }: PosterStageProps) {
  const { posterPath, title, logo } = page;
  const preview = getTMDBImageUrl(posterPath, "w342");

  return (
    <section
      aria-label={title}
      className="wrap grid items-center gap-9 pt-3 md:grid-cols-[30vw_minmax(0,1fr)] md:gap-[6vw] xl:grid-cols-[minmax(0,400px)_minmax(0,1fr)]"
    >
      <div className="relative isolate w-3/5 md:w-full">
        <Glow src={preview} />
        <div
          data-grow-target
          style={preview ? { backgroundImage: `url(${preview})` } : undefined}
          className="aspect-2/3 overflow-hidden rounded-frame bg-card bg-cover bg-center"
        >
          <PosterImage
            path={posterPath}
            priority
            releasesHold
            sizes="(min-width: 1280px) 400px, (min-width: 801px) 30vw, 60vw"
          />
        </div>
      </div>

      <div
        data-grow-copy
        className="relative flex min-w-0 flex-col items-start gap-5"
      >
        <MediaTitle title={title} logo={logo} />
        <MediaSummary page={page} />
        {actions}
        {page.facts.length > 0 ? (
          <MediaFacts
            facts={page.facts}
            className="mt-3 flex flex-wrap gap-x-14 gap-y-5"
          />
        ) : null}
      </div>
    </section>
  );
}

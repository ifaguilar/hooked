import type { ReactNode } from "react";

import { Picture } from "@/components/layout/picture";
import { MediaSummary } from "@/features/media/components/media-summary";
import { MediaTitle } from "@/features/media/components/media-title";
import type { MediaPage } from "@/features/media/types";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";

type MediaStageProps = {
  page: MediaPage;
  actions: ReactNode;
};

export function MediaStage({ page, actions }: MediaStageProps) {
  const { picturePath, title, logo } = page;

  return (
    <section aria-label={title} className="stage">
      <div
        data-grow-target
        style={{
          backgroundImage: `url(${getTMDBImageUrl(picturePath, "w300")})`,
        }}
        className="stage-frame"
      >
        <Picture
          src={getTMDBImageUrl(picturePath, "w1280")}
          srcSet={getTMDBImageSrcSet(picturePath, ["w780", "w1280", "w1920"])}
          sizes="100vw"
          fetchPriority="high"
          releasesHold
          fallback={null}
          className="stage-art"
        />
      </div>

      <div data-grow-copy className="stage-copy wrap">
        <MediaTitle title={title} logo={logo} />
        <MediaSummary page={page} />
        {actions}
      </div>
    </section>
  );
}

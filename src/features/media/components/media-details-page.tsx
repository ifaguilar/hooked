import { PageContainer } from "@/components/layout/page-container";
import { MediaDetailsCast } from "@/features/media/components/media-details-cast";
import { MediaDetailsHero } from "@/features/media/components/media-details-hero";
import { MediaDetailsStats } from "@/features/media/components/media-details-stats";
import { MediaDetailsTrailers } from "@/features/media/components/media-details-trailers";
import { MediaRow } from "@/features/media/components/media-row";
import type { MediaPage } from "@/features/media/types";

type MediaDetailsPageProps = {
  page: MediaPage;
};

export function MediaDetailsPage({ page }: MediaDetailsPageProps) {
  return (
    <>
      <MediaDetailsHero page={page} />

      <PageContainer>
        <MediaDetailsStats page={page} />

        {page.cast.length > 0 ? <MediaDetailsCast cast={page.cast} /> : null}

        {page.trailers.length > 0 ? (
          <MediaDetailsTrailers trailers={page.trailers} />
        ) : null}

        {page.similar.length > 0 ? (
          <MediaRow title="More like this" items={page.similar} />
        ) : null}
      </PageContainer>
    </>
  );
}

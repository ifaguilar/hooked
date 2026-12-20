import { PageContainer } from "@/components/layout/page-container";
import { MediaAbout } from "@/features/media/components/media-about";
import { MediaDetailsCast } from "@/features/media/components/media-details-cast";
import { MediaRow } from "@/features/media/components/media-row";
import { MediaStage } from "@/features/media/components/media-stage";
import { PosterStage } from "@/features/media/components/poster-stage";
import type { MediaPage } from "@/features/media/types";

type MediaDetailsPageProps = {
  page: MediaPage;
};

export function MediaDetailsPage({ page }: MediaDetailsPageProps) {
  const Stage = page.picturePath ? MediaStage : PosterStage;

  return (
    <>
      <Stage page={page} actions={null} />

      <PageContainer className="pt-[clamp(72px,9vw,128px)] md:pt-[clamp(72px,9vw,128px)]">
        {page.picturePath ? <MediaAbout page={page} watch={null} /> : null}

        {page.cast.length > 0 ? <MediaDetailsCast cast={page.cast} /> : null}

        {page.suggestions.items.length > 0 ? (
          <MediaRow
            title={page.suggestions.title}
            items={page.suggestions.items}
          />
        ) : null}
      </PageContainer>
    </>
  );
}

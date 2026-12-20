import { PageContainer } from "@/components/layout/page-container";
import { MediaAbout } from "@/features/media/components/media-about";
import { MediaActions } from "@/features/media/components/media-actions";
import { MediaDetailsCast } from "@/features/media/components/media-details-cast";
import { MediaRow } from "@/features/media/components/media-row";
import { MediaStage } from "@/features/media/components/media-stage";
import { PosterStage } from "@/features/media/components/poster-stage";
import type { MediaPage } from "@/features/media/types";
import { WhereToWatch } from "@/features/watch/components/where-to-watch";

type MediaDetailsPageProps = {
  page: MediaPage;
};

export function MediaDetailsPage({ page }: MediaDetailsPageProps) {
  const Stage = page.picturePath ? MediaStage : PosterStage;
  const watch = page.hasServices ? (
    <WhereToWatch type={page.type} id={page.id} />
  ) : null;

  return (
    <>
      <Stage page={page} actions={<MediaActions page={page} />} />

      <PageContainer className="pt-[clamp(72px,9vw,128px)] md:pt-[clamp(72px,9vw,128px)]">
        {page.picturePath ? <MediaAbout page={page} watch={watch} /> : watch}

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

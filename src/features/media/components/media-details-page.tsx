import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { TypographyH2 } from "@/components/ui/typography";
import { MediaCarousel } from "@/features/media/components/media-carousel";
import { MediaDetailsCast } from "@/features/media/components/media-details-cast";
import { MediaDetailsHero } from "@/features/media/components/media-details-hero";
import { MediaDetailsStats } from "@/features/media/components/media-details-stats";
import { MediaDetailsTrailers } from "@/features/media/components/media-details-trailers";
import type { MediaPage } from "@/features/media/types";

type MediaDetailsPageProps = {
  page: MediaPage;
};

export function MediaDetailsPage({ page }: MediaDetailsPageProps) {
  return (
    <>
      <MediaDetailsHero page={page} />

      <PageContainer className="lg:px-16">
        <MediaDetailsStats page={page} />

        {page.cast.length > 0 ? (
          <PageSection>
            <TypographyH2>Top Billed Cast</TypographyH2>
            <MediaDetailsCast cast={page.cast} />
          </PageSection>
        ) : null}

        {page.trailers.length > 0 ? (
          <PageSection>
            <TypographyH2>Trailers</TypographyH2>
            <MediaDetailsTrailers trailers={page.trailers} />
          </PageSection>
        ) : null}

        {page.similar.length > 0 ? (
          <PageSection>
            <TypographyH2>More Like This</TypographyH2>
            <MediaCarousel items={page.similar} label="More like this" />
          </PageSection>
        ) : null}
      </PageContainer>
    </>
  );
}

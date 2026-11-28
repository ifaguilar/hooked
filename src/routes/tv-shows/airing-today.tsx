import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";

import { CardGrid, CardGridSkeleton } from "@/components/layout/card-grid";
import { ListPagination } from "@/components/layout/list-pagination";
import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { TypographyH2 } from "@/components/ui/typography";
import { MediaCard } from "@/features/media/components/media-card";
import { tvShowQueries } from "@/features/tv-shows/api/queries";
import { redirectToCanonicalPage } from "@/lib/router/redirect-to-canonical-page";
import { pageHead } from "@/lib/seo/page-head";
import { TMDBListParamsSchema } from "@/lib/tmdb/utils/schemas";

export const Route = createFileRoute("/tv-shows/airing-today")({
  component: AiringTodayTvShowsPage,
  validateSearch: TMDBListParamsSchema,
  beforeLoad: ({ location, search }) =>
    redirectToCanonicalPage(location, search.page),
  loaderDeps: ({ search }) => ({
    page: search.page,
  }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(tvShowQueries.airingToday(deps));
  },
  head: () => pageHead({ title: "TV Shows Airing Today" }),
});

function AiringTodayTvShowsPage() {
  return (
    <PageContainer>
      <PageSection>
        <TypographyH2>Airing Today</TypographyH2>
        <Suspense fallback={<CardGridSkeleton />}>
          <AiringTodayTvShowsList />
        </Suspense>
      </PageSection>
    </PageContainer>
  );
}

function AiringTodayTvShowsList() {
  const search = Route.useSearch();
  const { data: airingTodayTvShows } = useSuspenseQuery(
    tvShowQueries.airingToday(search),
  );

  return (
    <>
      <CardGrid>
        {airingTodayTvShows.results.map((tvShow) => (
          <MediaCard key={tvShow.id} media={tvShow} type="tv" />
        ))}
      </CardGrid>
      <ListPagination
        currentPage={airingTodayTvShows.page}
        totalPages={airingTodayTvShows.total_pages}
        from={Route.fullPath}
      />
    </>
  );
}

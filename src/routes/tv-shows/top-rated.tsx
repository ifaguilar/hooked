import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";

import {
  CardGrid,
  CardGridSkeleton,
  PRIORITY_CARD_COUNT,
} from "@/components/layout/card-grid";
import { ListPagination } from "@/components/layout/list-pagination";
import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { TypographyH2 } from "@/components/ui/typography";
import { MediaCard } from "@/features/media/components/media-card";
import { tvShowQueries } from "@/features/tv-shows/api/queries";
import { redirectToCanonicalPage } from "@/lib/router/redirect-to-canonical-page";
import { pageHead } from "@/lib/seo/page-head";
import { validateListSearch } from "@/lib/tmdb/utils/route-params";

export const Route = createFileRoute("/tv-shows/top-rated")({
  component: TopRatedTvShowsPage,
  validateSearch: validateListSearch,
  beforeLoad: ({ location, search }) =>
    redirectToCanonicalPage(location, search.page),
  loaderDeps: ({ search }) => ({
    page: search.page,
  }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(tvShowQueries.topRated(deps));
  },
  head: () => pageHead({ title: "Top Rated TV Shows" }),
});

function TopRatedTvShowsPage() {
  return (
    <PageContainer>
      <PageSection>
        <TypographyH2>Top-Rated</TypographyH2>
        <Suspense fallback={<CardGridSkeleton />}>
          <TopRatedTvShowsList />
        </Suspense>
      </PageSection>
    </PageContainer>
  );
}

function TopRatedTvShowsList() {
  const search = Route.useSearch();
  const { data: topRatedTvShows } = useSuspenseQuery(
    tvShowQueries.topRated(search),
  );

  return (
    <>
      <CardGrid>
        {topRatedTvShows.results.map((tvShow, index) => (
          <MediaCard
            key={tvShow.id}
            priority={index < PRIORITY_CARD_COUNT}
            media={tvShow}
            type="tv"
          />
        ))}
      </CardGrid>
      <ListPagination
        currentPage={topRatedTvShows.page}
        totalPages={topRatedTvShows.total_pages}
        from={Route.fullPath}
      />
    </>
  );
}

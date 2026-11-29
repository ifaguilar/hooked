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
import { movieQueries } from "@/features/movies/api/queries";
import { redirectToCanonicalPage } from "@/lib/router/redirect-to-canonical-page";
import { pageHead } from "@/lib/seo/page-head";
import { validateListSearch } from "@/lib/tmdb/utils/route-params";

export const Route = createFileRoute("/movies/upcoming")({
  component: UpcomingMoviesPage,
  validateSearch: validateListSearch,
  beforeLoad: ({ location, search }) =>
    redirectToCanonicalPage(location, search.page),
  loaderDeps: ({ search }) => ({
    page: search.page,
  }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(movieQueries.upcoming(deps));
  },
  head: () => pageHead({ title: "Upcoming Movies" }),
});

function UpcomingMoviesPage() {
  return (
    <PageContainer>
      <PageSection>
        <TypographyH2>Upcoming</TypographyH2>
        <Suspense fallback={<CardGridSkeleton />}>
          <UpcomingMoviesList />
        </Suspense>
      </PageSection>
    </PageContainer>
  );
}

function UpcomingMoviesList() {
  const search = Route.useSearch();
  const { data: upcomingMovies } = useSuspenseQuery(
    movieQueries.upcoming(search),
  );

  return (
    <>
      <CardGrid>
        {upcomingMovies.results.map((movie, index) => (
          <MediaCard
            key={movie.id}
            priority={index < PRIORITY_CARD_COUNT}
            media={movie}
            type="movie"
          />
        ))}
      </CardGrid>
      <ListPagination
        currentPage={upcomingMovies.page}
        totalPages={upcomingMovies.total_pages}
        from={Route.fullPath}
      />
    </>
  );
}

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

export const Route = createFileRoute("/movies/now-playing")({
  component: NowPlayingMoviesPage,
  validateSearch: validateListSearch,
  beforeLoad: ({ location, search }) =>
    redirectToCanonicalPage(location, search.page),
  loaderDeps: ({ search }) => ({
    page: search.page,
  }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(movieQueries.nowPlaying(deps));
  },
  head: () => pageHead({ title: "Now Playing Movies" }),
});

function NowPlayingMoviesPage() {
  return (
    <PageContainer>
      <PageSection>
        <TypographyH2>Now Playing</TypographyH2>
        <Suspense fallback={<CardGridSkeleton />}>
          <NowPlayingMoviesList />
        </Suspense>
      </PageSection>
    </PageContainer>
  );
}

function NowPlayingMoviesList() {
  const search = Route.useSearch();
  const { data: nowPlayingMovies } = useSuspenseQuery(
    movieQueries.nowPlaying(search),
  );

  return (
    <>
      <CardGrid>
        {nowPlayingMovies.results.map((movie, index) => (
          <MediaCard
            key={movie.id}
            priority={index < PRIORITY_CARD_COUNT}
            media={movie}
            type="movie"
          />
        ))}
      </CardGrid>
      <ListPagination
        currentPage={nowPlayingMovies.page}
        totalPages={nowPlayingMovies.total_pages}
        from={Route.fullPath}
      />
    </>
  );
}

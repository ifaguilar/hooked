import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { buttonVariants } from "@/components/ui/button";
import { TypographyH2 } from "@/components/ui/typography";
import { FIRST_PAGE } from "@/config/constants";
import { MediaCarousel } from "@/features/media/components/media-carousel";
import { MediaHero } from "@/features/media/components/media-hero";
import { movieQueries } from "@/features/movies/api/queries";
import { tvShowQueries } from "@/features/tv-shows/api/queries";
import { cn } from "@/utils/cn";

export const Route = createFileRoute("/")({
  component: HomePage,
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(
        movieQueries.popular({ page: FIRST_PAGE }),
      ),
      context.queryClient.ensureQueryData(
        tvShowQueries.popular({ page: FIRST_PAGE }),
      ),
    ]);

    return { randomMediaSeed: Math.random() };
  },
});

function HomePage() {
  const { randomMediaSeed } = Route.useLoaderData();

  const { data: popularMovies } = useSuspenseQuery(
    movieQueries.popular({ page: FIRST_PAGE }),
  );
  const { data: popularTvShows } = useSuspenseQuery(
    tvShowQueries.popular({ page: FIRST_PAGE }),
  );

  const movies = popularMovies.results.map((media) => ({
    type: "movie" as const,
    media,
  }));
  const tvShows = popularTvShows.results.map((media) => ({
    type: "tv" as const,
    media,
  }));

  const allMedia = [...movies, ...tvShows];
  const featured = allMedia[Math.floor(randomMediaSeed * allMedia.length)];

  return (
    <>
      {featured ? <MediaHero {...featured} /> : null}

      <PageContainer className="lg:px-16">
        <PageSection>
          <div className="flex items-center justify-between">
            <TypographyH2>Trending Movies</TypographyH2>
            <Link
              to="/movies/popular"
              search={{ page: FIRST_PAGE }}
              className={cn(buttonVariants({ variant: "link" }))}
            >
              <span>View all</span>
              <ArrowRightIcon />
            </Link>
          </div>
          <MediaCarousel items={movies} label="Trending movies" />
        </PageSection>

        <PageSection>
          <div className="flex items-center justify-between">
            <TypographyH2>Trending TV Shows</TypographyH2>
            <Link
              to="/tv-shows/popular"
              search={{ page: FIRST_PAGE }}
              className={cn(buttonVariants({ variant: "link" }))}
            >
              <span>View all</span>
              <ArrowRightIcon />
            </Link>
          </div>
          <MediaCarousel items={tvShows} label="Trending TV shows" />
        </PageSection>
      </PageContainer>
    </>
  );
}

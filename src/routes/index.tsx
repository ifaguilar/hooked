import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { buttonVariants } from "@/components/ui/button";
import { FIRST_PAGE } from "@/config/constants";
import { MediaHero } from "@/features/media/components/media-hero";
import { MediaRow } from "@/features/media/components/media-row";
import { movieQueries } from "@/features/movies/api/queries";
import { tvShowQueries } from "@/features/tv-shows/api/queries";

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

  const allMedia = [...popularMovies.items, ...popularTvShows.items];
  const featured = allMedia[Math.floor(randomMediaSeed * allMedia.length)];

  return (
    <>
      {featured ? <MediaHero item={featured} /> : null}

      <PageContainer>
        <MediaRow
          title="Trending movies"
          items={popularMovies.items}
          action={
            <Link
              to="/movies/popular"
              search={{ page: FIRST_PAGE }}
              aria-label="View all popular movies"
              className={buttonVariants({ variant: "link", size: "text" })}
            >
              View all
              <ArrowRightIcon />
            </Link>
          }
        />

        <MediaRow
          title="Trending TV shows"
          items={popularTvShows.items}
          action={
            <Link
              to="/tv-shows/popular"
              search={{ page: FIRST_PAGE }}
              aria-label="View all popular TV shows"
              className={buttonVariants({ variant: "link", size: "text" })}
            >
              View all
              <ArrowRightIcon />
            </Link>
          }
        />
      </PageContainer>
    </>
  );
}

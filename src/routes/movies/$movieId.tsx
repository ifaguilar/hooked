import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";

import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { TypographyH2 } from "@/components/ui/typography";
import {
  MediaCarousel,
  MediaCarouselSkeleton,
} from "@/features/media/components/media-carousel";
import {
  MediaDetailsCast,
  MediaDetailsCastSkeleton,
} from "@/features/media/components/media-details-cast";
import {
  MediaDetailsHero,
  MediaDetailsHeroSkeleton,
} from "@/features/media/components/media-details-hero";
import {
  MediaDetailsStats,
  MediaDetailsStatsSkeleton,
} from "@/features/media/components/media-details-stats";
import {
  MediaDetailsTrailers,
  MediaDetailsTrailersSkeleton,
} from "@/features/media/components/media-details-trailers";
import { mediaPageHeadData } from "@/features/media/utils/page-head-data";
import { movieQueries } from "@/features/movies/api/queries";
import { pageHead } from "@/lib/seo/page-head";
import { parseTMDBIdParam } from "@/lib/tmdb/utils/route-params";

export const Route = createFileRoute("/movies/$movieId")({
  params: {
    parse: (params) => ({ movieId: parseTMDBIdParam(params.movieId) }),
    stringify: (params) => ({ movieId: String(params.movieId) }),
  },
  component: MovieDetailsPage,
  loader: async ({ context, params }) => {
    const media = await context.queryClient.ensureQueryData(
      movieQueries.details(params.movieId),
    );

    return mediaPageHeadData(media.title, media.release_date, media);
  },
  head: ({ loaderData }) => pageHead(loaderData),
});

function MovieDetailsPage() {
  const { movieId } = Route.useParams();

  return (
    <>
      <Suspense fallback={<MediaDetailsHeroSkeleton />}>
        <MovieDetailsHero movieId={movieId} />
      </Suspense>

      <PageContainer className="lg:px-16">
        <Suspense
          fallback={
            <>
              <MediaDetailsStatsSkeleton />
              <PageSection>
                <TypographyH2>Top Billed Cast</TypographyH2>
                <MediaDetailsCastSkeleton />
              </PageSection>
              <PageSection>
                <TypographyH2>Trailers</TypographyH2>
                <MediaDetailsTrailersSkeleton />
              </PageSection>
              <PageSection>
                <TypographyH2>More Like This</TypographyH2>
                <MediaCarouselSkeleton />
              </PageSection>
            </>
          }
        >
          <MovieDetailsSections movieId={movieId} />
        </Suspense>
      </PageContainer>
    </>
  );
}

function MovieDetailsHero({ movieId }: { movieId: number }) {
  const { data: movie } = useSuspenseQuery(movieQueries.details(movieId));
  return <MediaDetailsHero type="movie" media={movie} />;
}

function MovieDetailsSections({ movieId }: { movieId: number }) {
  const { data: movie } = useSuspenseQuery(movieQueries.details(movieId));

  return (
    <>
      <MediaDetailsStats
        status={movie.status}
        originalLanguage={movie.original_language}
        voteCount={movie.vote_count}
        homepage={movie.homepage || undefined}
      />

      {movie.credits.cast.length > 0 ? (
        <PageSection>
          <TypographyH2>Top Billed Cast</TypographyH2>
          <MediaDetailsCast cast={movie.credits.cast} />
        </PageSection>
      ) : null}

      {movie.videos.results.some(
        (video) => video.site === "YouTube" && video.type === "Trailer",
      ) ? (
        <PageSection>
          <TypographyH2>Trailers</TypographyH2>
          <MediaDetailsTrailers videos={movie.videos.results} />
        </PageSection>
      ) : null}

      {movie.similar.results.length > 0 ? (
        <PageSection>
          <TypographyH2>More Like This</TypographyH2>
          <MediaCarousel
            items={movie.similar.results.map((media) => ({
              type: "movie",
              media,
            }))}
            label="More like this"
          />
        </PageSection>
      ) : null}
    </>
  );
}

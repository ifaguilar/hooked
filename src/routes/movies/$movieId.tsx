import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { MediaDetailsPage } from "@/features/media/components/media-details-page";
import { mediaPageHeadData } from "@/features/media/utils/page-head-data";
import { movieQueries } from "@/features/movies/api/queries";
import { loadPreview } from "@/lib/router/growing-picture";
import { pageHead } from "@/lib/seo/page-head";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";
import { parseTMDBIdParam } from "@/lib/tmdb/utils/route-params";

export const Route = createFileRoute("/movies/$movieId")({
  params: {
    parse: (params) => ({ movieId: parseTMDBIdParam(params.movieId) }),
    stringify: (params) => ({ movieId: String(params.movieId) }),
  },
  component: MovieDetailsPage,
  loader: async ({ context, params }) => {
    const page = await context.queryClient.ensureQueryData(
      movieQueries.details(params.movieId),
    );

    await loadPreview(getTMDBImageUrl(page.backdropPath, "w300"));

    return mediaPageHeadData(page);
  },
  head: ({ loaderData }) => pageHead(loaderData),
});

function MovieDetailsPage() {
  const { movieId } = Route.useParams();
  const { data: page } = useSuspenseQuery(movieQueries.details(movieId));

  return <MediaDetailsPage key={movieId} page={page} />;
}

import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { MediaDetailsPage } from "@/features/media/components/media-details-page";
import { mediaPageHeadData } from "@/features/media/utils/page-head-data";
import { tvShowQueries } from "@/features/tv-shows/api/queries";
import { loadPreview } from "@/lib/router/growing-picture";
import { pageHead } from "@/lib/seo/page-head";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";
import { parseTMDBIdParam } from "@/lib/tmdb/utils/route-params";

export const Route = createFileRoute("/tv-shows/$tvShowId")({
  params: {
    parse: (params) => ({ tvShowId: parseTMDBIdParam(params.tvShowId) }),
    stringify: (params) => ({ tvShowId: String(params.tvShowId) }),
  },
  component: TvShowDetailsPage,
  loader: async ({ context, params }) => {
    const page = await context.queryClient.ensureQueryData(
      tvShowQueries.details(params.tvShowId),
    );

    await loadPreview(getTMDBImageUrl(page.backdropPath, "w300"));

    return mediaPageHeadData(page);
  },
  head: ({ loaderData }) => pageHead(loaderData),
});

function TvShowDetailsPage() {
  const { tvShowId } = Route.useParams();
  const { data: page } = useSuspenseQuery(tvShowQueries.details(tvShowId));

  return <MediaDetailsPage key={tvShowId} page={page} />;
}

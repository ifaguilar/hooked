import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { findList } from "@/config/navigation";
import { MediaList } from "@/features/media/components/media-list";
import { tvShowQueries } from "@/features/tv-shows/api/queries";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/tv-shows/top-rated")({
  ...listRouteOptions({
    title: findList("/tv-shows/top-rated").list.heading,
    query: tvShowQueries.topRated,
  }),
  component: TopRatedTvShowsPage,
});

function TopRatedTvShowsPage() {
  const { data } = useSuspenseQuery(tvShowQueries.topRated(Route.useSearch()));

  return (
    <ListPage
      from={Route.fullPath}
      page={data.page}
      totalPages={data.totalPages}
    >
      <MediaList items={data.items} />
    </ListPage>
  );
}

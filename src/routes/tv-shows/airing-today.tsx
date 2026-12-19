import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { MediaCard } from "@/features/media/components/media-card";
import { tvShowQueries } from "@/features/tv-shows/api/queries";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/tv-shows/airing-today")({
  ...listRouteOptions({
    title: "TV Shows Airing Today",
    query: tvShowQueries.airingToday,
  }),
  component: AiringTodayTvShowsPage,
});

function AiringTodayTvShowsPage() {
  const { data } = useSuspenseQuery(
    tvShowQueries.airingToday(Route.useSearch()),
  );

  return (
    <ListPage
      heading="Airing Today"
      list={data}
      from={Route.fullPath}
      renderCard={(media, priority) => (
        <MediaCard key={media.id} type="tv" media={media} priority={priority} />
      )}
    />
  );
}

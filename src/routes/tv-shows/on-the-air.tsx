import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { findList } from "@/config/navigation";
import { MediaCard } from "@/features/media/components/media-card";
import { tvShowQueries } from "@/features/tv-shows/api/queries";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/tv-shows/on-the-air")({
  ...listRouteOptions({
    title: findList("/tv-shows/on-the-air").list.heading,
    query: tvShowQueries.onTheAir,
  }),
  component: OnTheAirTvShowsPage,
});

function OnTheAirTvShowsPage() {
  const { data } = useSuspenseQuery(tvShowQueries.onTheAir(Route.useSearch()));

  return (
    <ListPage
      list={data}
      from={Route.fullPath}
      renderCard={(media, priority) => (
        <MediaCard
          key={media.id}
          section="list"
          type="tv"
          media={media}
          priority={priority}
        />
      )}
    />
  );
}

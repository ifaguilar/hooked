import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { MediaCard } from "@/features/media/components/media-card";
import { movieQueries } from "@/features/movies/api/queries";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/movies/upcoming")({
  ...listRouteOptions({
    title: "Upcoming Movies",
    query: movieQueries.upcoming,
  }),
  component: UpcomingMoviesPage,
});

function UpcomingMoviesPage() {
  const { data } = useSuspenseQuery(movieQueries.upcoming(Route.useSearch()));

  return (
    <ListPage
      heading="Upcoming"
      list={data}
      from={Route.fullPath}
      renderCard={(media, priority) => (
        <MediaCard
          key={media.id}
          type="movie"
          media={media}
          priority={priority}
        />
      )}
    />
  );
}

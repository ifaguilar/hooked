import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { findList } from "@/config/navigation";
import { MediaCard } from "@/features/media/components/media-card";
import { movieQueries } from "@/features/movies/api/queries";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/movies/top-rated")({
  ...listRouteOptions({
    title: findList("/movies/top-rated").list.heading,
    query: movieQueries.topRated,
  }),
  component: TopRatedMoviesPage,
});

function TopRatedMoviesPage() {
  const { data } = useSuspenseQuery(movieQueries.topRated(Route.useSearch()));

  return (
    <ListPage
      list={data}
      from={Route.fullPath}
      renderCard={(media, priority) => (
        <MediaCard
          key={media.id}
          section="list"
          type="movie"
          media={media}
          priority={priority}
        />
      )}
    />
  );
}

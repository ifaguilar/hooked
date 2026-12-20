import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { findList } from "@/config/navigation";
import { MediaList } from "@/features/media/components/media-list";
import { movieQueries } from "@/features/movies/api/queries";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/movies/now-playing")({
  ...listRouteOptions({
    title: findList("/movies/now-playing").list.heading,
    query: movieQueries.nowPlaying,
  }),
  component: NowPlayingMoviesPage,
});

function NowPlayingMoviesPage() {
  const { data } = useSuspenseQuery(movieQueries.nowPlaying(Route.useSearch()));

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

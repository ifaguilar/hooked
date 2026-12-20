import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { findList } from "@/config/navigation";
import { personQueries } from "@/features/people/api/queries";
import { PersonList } from "@/features/people/components/person-list";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/people/trending")({
  ...listRouteOptions({
    title: findList("/people/trending").list.heading,
    query: personQueries.trending,
  }),
  component: TrendingPeoplePage,
});

function TrendingPeoplePage() {
  const { data } = useSuspenseQuery(personQueries.trending(Route.useSearch()));

  return (
    <ListPage
      from={Route.fullPath}
      page={data.page}
      totalPages={data.totalPages}
    >
      <PersonList people={data.items} />
    </ListPage>
  );
}

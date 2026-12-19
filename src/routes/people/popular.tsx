import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { ListPage } from "@/components/layout/list-page";
import { personQueries } from "@/features/people/api/queries";
import { PersonCard } from "@/features/people/components/person-card";
import { listRouteOptions } from "@/lib/router/list-route-options";

export const Route = createFileRoute("/people/popular")({
  ...listRouteOptions({
    title: "Popular People",
    query: personQueries.popular,
  }),
  component: PopularPeoplePage,
});

function PopularPeoplePage() {
  const { data } = useSuspenseQuery(personQueries.popular(Route.useSearch()));

  return (
    <ListPage
      heading="Popular"
      list={data}
      from={Route.fullPath}
      renderCard={(person, priority) => (
        <PersonCard key={person.id} person={person} priority={priority} />
      )}
    />
  );
}

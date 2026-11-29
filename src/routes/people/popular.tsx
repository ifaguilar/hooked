import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";

import {
  CardGrid,
  CardGridSkeleton,
  PRIORITY_CARD_COUNT,
} from "@/components/layout/card-grid";
import { ListPagination } from "@/components/layout/list-pagination";
import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { TypographyH2 } from "@/components/ui/typography";
import { personQueries } from "@/features/people/api/queries";
import { PersonCard } from "@/features/people/components/person-card";
import { redirectToCanonicalPage } from "@/lib/router/redirect-to-canonical-page";
import { pageHead } from "@/lib/seo/page-head";
import { validateListSearch } from "@/lib/tmdb/utils/route-params";

export const Route = createFileRoute("/people/popular")({
  component: PopularPeoplePage,
  validateSearch: validateListSearch,
  beforeLoad: ({ location, search }) =>
    redirectToCanonicalPage(location, search.page),
  loaderDeps: ({ search }) => ({
    page: search.page,
  }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(personQueries.popular(deps));
  },
  head: () => pageHead({ title: "Popular People" }),
});

function PopularPeoplePage() {
  return (
    <PageContainer>
      <PageSection>
        <TypographyH2>Popular</TypographyH2>
        <Suspense fallback={<CardGridSkeleton />}>
          <PopularPeopleList />
        </Suspense>
      </PageSection>
    </PageContainer>
  );
}

function PopularPeopleList() {
  const search = Route.useSearch();
  const { data: popularPeople } = useSuspenseQuery(
    personQueries.popular(search),
  );

  return (
    <>
      <CardGrid>
        {popularPeople.results.map((person, index) => (
          <PersonCard
            key={person.id}
            priority={index < PRIORITY_CARD_COUNT}
            person={person}
          />
        ))}
      </CardGrid>
      <ListPagination
        currentPage={popularPeople.page}
        totalPages={popularPeople.total_pages}
        from={Route.fullPath}
      />
    </>
  );
}

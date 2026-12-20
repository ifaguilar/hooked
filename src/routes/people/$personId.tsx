import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { TypographyH2 } from "@/components/ui/typography";
import { MediaRow } from "@/features/media/components/media-row";
import { personQueries } from "@/features/people/api/queries";
import { PersonBiography } from "@/features/people/components/person-biography";
import { PersonFilmography } from "@/features/people/components/person-filmography";
import { PersonHero } from "@/features/people/components/person-hero";
import { loadPreview } from "@/lib/router/growing-picture";
import { pageHead } from "@/lib/seo/page-head";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";
import { parseTMDBIdParam } from "@/lib/tmdb/utils/route-params";

export const Route = createFileRoute("/people/$personId")({
  params: {
    parse: (params) => ({ personId: parseTMDBIdParam(params.personId) }),
    stringify: (params) => ({ personId: String(params.personId) }),
  },
  component: PersonDetailsPage,
  loader: async ({ context, params }) => {
    const person = await context.queryClient.ensureQueryData(
      personQueries.details(params.personId),
    );

    await loadPreview(getTMDBImageUrl(person.profilePath, "w185"));

    return {
      title: person.name,
      description:
        person.biography[0] ??
        `${person.name} is known for ${person.department.toLowerCase()}.`,
      image: getTMDBImageUrl(person.profilePath, "h632"),
      card: "summary" as const,
    };
  },
  head: ({ loaderData }) => pageHead(loaderData),
});

function PersonDetailsPage() {
  const { personId } = Route.useParams();
  const { data: person } = useSuspenseQuery(personQueries.details(personId));

  return (
    <>
      <PersonHero person={person} />

      <PageContainer>
        <PageSection>
          <TypographyH2>Biography</TypographyH2>
          <PersonBiography name={person.name} paragraphs={person.biography} />
        </PageSection>

        {person.knownFor.length > 0 ? (
          <MediaRow title="Known for" items={person.knownFor} />
        ) : null}

        {person.filmography.length > 0 ? (
          <PageSection>
            <TypographyH2>Filmography</TypographyH2>
            <PersonFilmography departments={person.filmography} />
          </PageSection>
        ) : null}
      </PageContainer>
    </>
  );
}

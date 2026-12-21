import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Fragment } from "react";

import { PageContainer } from "@/components/layout/page-container";
import { PictureHold } from "@/components/layout/picture-hold";
import { MediaRow } from "@/features/media/components/media-row";
import { personQueries } from "@/features/people/api/queries";
import { PersonBestKnown } from "@/features/people/components/person-best-known";
import { PersonFilmography } from "@/features/people/components/person-filmography";
import { PersonPhotos } from "@/features/people/components/person-photos";
import { PersonStage } from "@/features/people/components/person-stage";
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
    <Fragment key={personId}>
      <PictureHold enabled={Boolean(person.profilePath)}>
        <PersonStage person={person} />

        <PageContainer className="pt-[clamp(72px,9vw,128px)] md:pt-[clamp(72px,9vw,128px)]">
          {person.bestKnownFor.length > 0 ? (
            <PersonBestKnown titles={person.bestKnownFor} />
          ) : null}

          {person.photos.length > 0 ? (
            <PersonPhotos name={person.name} photos={person.photos} />
          ) : null}

          <PersonFilmography groups={person.filmography} />

          {person.suggestions && person.suggestions.items.length > 0 ? (
            <MediaRow
              title={person.suggestions.title}
              items={person.suggestions.items}
            />
          ) : null}
        </PageContainer>
      </PictureHold>
    </Fragment>
  );
}

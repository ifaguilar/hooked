import { ExternalLink } from "@/components/layout/external-link";
import { Fact } from "@/components/layout/fact";
import { TypographyH1 } from "@/components/ui/typography";
import { PosterImage } from "@/features/media/components/poster-image";
import type { PersonPage } from "@/features/people/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

type PersonHeroProps = {
  person: PersonPage;
};

export function PersonHero({ person }: PersonHeroProps) {
  const { born, died } = person;
  const preview = getTMDBImageUrl(person.profilePath, "w185");

  return (
    <div>
      <div className="wrap flex items-end gap-6 pt-6 md:gap-10">
        <div
          data-grow-target
          style={preview ? { backgroundImage: `url(${preview})` } : undefined}
          className="aspect-2/3 w-28 shrink-0 overflow-hidden rounded-art bg-cover bg-center md:w-48 lg:w-56"
        >
          <PosterImage
            path={person.profilePath}
            kind="profile"
            priority
            sizes="(min-width: 1024px) 224px, (min-width: 768px) 192px, 112px"
          />
        </div>

        <div data-grow-copy className="flex min-w-0 flex-col gap-4 md:gap-6">
          <TypographyH1 className="text-3xl md:text-5xl lg:text-6xl">
            {person.name}
          </TypographyH1>

          <dl className="flex flex-wrap gap-x-8 gap-y-4">
            <Fact label="Known for">{person.department}</Fact>

            {born ? (
              <Fact label="Born">
                {[born.date, born.age === undefined ? "" : `age ${born.age}`]
                  .filter(Boolean)
                  .join(", ")}
                {born.place ? (
                  <span className="block font-normal text-muted-foreground">
                    {born.place}
                  </span>
                ) : null}
              </Fact>
            ) : null}

            {died ? (
              <Fact label="Died">
                {died.date}
                {died.age === undefined ? "" : `, aged ${died.age}`}
              </Fact>
            ) : null}

            {person.imdbUrl || person.homepage ? (
              <Fact label="Links">
                <span className="flex flex-wrap gap-x-4">
                  {person.imdbUrl ? (
                    <ExternalLink href={person.imdbUrl}>IMDb</ExternalLink>
                  ) : null}
                  {person.homepage ? (
                    <ExternalLink href={person.homepage}>Website</ExternalLink>
                  ) : null}
                </span>
              </Fact>
            ) : null}
          </dl>
        </div>
      </div>
    </div>
  );
}

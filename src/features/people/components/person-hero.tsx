import { ExternalLinkIcon, UserCircle2 } from "lucide-react";
import type { ReactNode } from "react";

import { TypographyH1 } from "@/components/ui/typography";
import { PosterImage } from "@/features/media/components/poster-image";
import type { PersonPage } from "@/features/people/types";

type PersonHeroProps = {
  person: PersonPage;
};

export function PersonHero({ person }: PersonHeroProps) {
  const { born, died } = person;

  return (
    <div className="border-b border-border/20 bg-linear-to-b from-muted to-background">
      <div className="container mx-auto flex items-end gap-6 p-6 pt-12 md:gap-10 md:p-12 md:pt-24 lg:p-16 lg:pt-32">
        <div className="aspect-2/3 w-28 shrink-0 overflow-hidden rounded-2xl border border-border/20 bg-muted shadow-2xl md:w-48 lg:w-56">
          {person.profilePath ? (
            <PosterImage
              path={person.profilePath}
              kind="profile"
              priority
              sizes="(min-width: 1024px) 224px, (min-width: 768px) 192px, 112px"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-muted-foreground">
              <UserCircle2 className="size-10 opacity-40 md:size-16" />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-4 md:gap-6">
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

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="text-sm font-semibold">{children}</dd>
    </div>
  );
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1 text-primary underline-offset-4 hover:underline"
    >
      {children}
      <ExternalLinkIcon className="size-3.5" />
    </a>
  );
}

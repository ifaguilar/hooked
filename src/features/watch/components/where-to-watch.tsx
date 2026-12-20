import { useQuery } from "@tanstack/react-query";

import { PageSection } from "@/components/layout/page-section";
import { Picture } from "@/components/layout/picture";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { watchQueries } from "@/features/watch/api/queries";
import type { ServiceGroup } from "@/features/watch/types";
import { countryPhrase, DEFAULT_COUNTRY } from "@/features/watch/utils/country";
import type { MediaType } from "@/lib/tmdb/types/model";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

export const WHERE_TO_WATCH_ID = "watch";

const LOADING_GROUPS = ["first", "second"];

type WhereToWatchProps = {
  type: MediaType;
  id: number;
};

export function WhereToWatch({ type, id }: WhereToWatchProps) {
  const { data: country } = useQuery(watchQueries.country());
  const services = useQuery({
    ...watchQueries.services({
      type,
      id,
      country: country ?? DEFAULT_COUNTRY,
    }),
    enabled: country !== undefined,
  });

  return (
    <PageSection
      id={WHERE_TO_WATCH_ID}
      aria-busy={services.isPending}
      className="scroll-mt-10"
    >
      <SectionHeading title="Where to watch" />
      {services.data && country ? (
        <ServiceList groups={services.data} country={country} />
      ) : null}
      {services.isPending ? <LoadingServices /> : null}
      {services.isError ? (
        <div className="flex flex-col items-start gap-4">
          <p>Where to watch isn’t working right now.</p>
          <Button variant="quiet" onClick={() => void services.refetch()}>
            Try again
          </Button>
        </div>
      ) : null}
    </PageSection>
  );
}

type ServiceListProps = {
  groups: ServiceGroup[];
  country: string;
};

function ServiceList({ groups, country }: ServiceListProps) {
  const place = countryPhrase(country);

  if (groups.length === 0) {
    return <p>No services found in {place}, according to JustWatch.</p>;
  }

  return (
    <div className="flex flex-col gap-7">
      {groups.map(({ label, services }) => (
        <div key={label} className="flex flex-col gap-3">
          <h3 className="font-semibold text-muted-foreground">{label}</h3>
          <ul className="grid grid-cols-5 gap-3 md:grid-cols-[repeat(5,minmax(0,84px))] md:gap-4">
            {services.map((service) => (
              <li
                key={service.id}
                className="text-[0.8125rem] leading-tight font-semibold wrap-break-word md:text-[0.9375rem]"
              >
                <span className="mb-2.5 block size-13.5 overflow-hidden rounded-control bg-card md:size-16">
                  <Picture
                    src={getTMDBImageUrl(service.logoPath, "w154")}
                    loading="lazy"
                    className="size-full"
                  />
                </span>
                {service.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="text-[0.9375rem] text-muted-foreground">
        In {place}, according to JustWatch.
      </p>
    </div>
  );
}

function LoadingServices() {
  return (
    <div className="flex flex-col gap-7">
      <span className="sr-only">Loading services</span>
      {LOADING_GROUPS.map((group) => (
        <div key={group} aria-hidden className="flex h-32 flex-col gap-3">
          <span className="h-6 w-20 rounded-lg bg-card" />
          <span className="h-16 max-w-100 rounded-control bg-card" />
        </div>
      ))}
      <span aria-hidden className="h-6 w-64 max-w-full rounded-lg bg-card" />
    </div>
  );
}

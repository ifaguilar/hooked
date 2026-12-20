import { ChevronDownIcon } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { PageSection } from "@/components/layout/page-section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Glow } from "@/features/media/components/glow";
import { PosterImage } from "@/features/media/components/poster-image";
import { Rating } from "@/features/media/components/rating";
import type { MediaSeason } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

const SEASONS_SHOWN = 5;

type MediaSeasonsProps = {
  seasons: MediaSeason[];
  posterPath?: string;
};

export function MediaSeasons({ seasons, posterPath }: MediaSeasonsProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const [showsAll, setShowsAll] = useState(false);
  const shown = showsAll ? seasons : seasons.slice(0, SEASONS_SHOWN);
  const firstOpen = shown.find((season) => season.story) ?? shown[0];
  const [activeId, setActiveId] = useState(firstOpen?.id);
  const active = seasons.find((season) => season.id === activeId) ?? firstOpen;

  if (!active) {
    return null;
  }

  const picture = active.posterPath ?? posterPath;

  function showAll() {
    flushSync(() => setShowsAll(true));

    const added = listRef.current?.children[SEASONS_SHOWN];

    added
      ?.querySelector<HTMLElement>("[data-season]")
      ?.focus({ preventScroll: true });
  }

  return (
    <PageSection>
      <SectionHeading title="Seasons" />
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_30vw] md:gap-[5vw] xl:grid-cols-[minmax(0,1fr)_clamp(380px,33vw,500px)]">
        <div className="flex flex-col items-start gap-6">
          <ol ref={listRef} className="flex w-full flex-col gap-2">
            {shown.map((season) => (
              <li key={season.id}>
                <SeasonItem
                  season={season}
                  startsOpen={season.id === firstOpen?.id}
                  onOpen={() => setActiveId(season.id)}
                />
              </li>
            ))}
          </ol>
          {shown.length < seasons.length ? (
            <Button variant="quiet" onClick={showAll}>
              Show all {seasons.length} seasons
            </Button>
          ) : null}
        </div>

        <div aria-hidden className="sticky top-25 isolate hidden md:block">
          <div key={active.id} className="appear relative">
            <Glow src={getTMDBImageUrl(picture, "w342")} />
            <div className="aspect-2/3 overflow-hidden rounded-frame bg-card">
              <PosterImage
                path={picture}
                sizes="(min-width: 1280px) 33vw, 30vw"
              />
            </div>
          </div>
        </div>
      </div>
    </PageSection>
  );
}

type SeasonItemProps = {
  season: MediaSeason;
  startsOpen: boolean;
  onOpen: () => void;
};

function SeasonItem({ season, startsOpen, onOpen }: SeasonItemProps) {
  if (!season.story) {
    return (
      <div data-season tabIndex={-1} className="season-row">
        <SeasonRow season={season} />
      </div>
    );
  }

  return (
    <details
      name="season"
      open={startsOpen}
      onToggle={(event) => {
        if (event.currentTarget.open) {
          onOpen();
        }
      }}
      className="season group/season"
    >
      <summary data-season className="season-row">
        <SeasonRow season={season} />
        <ChevronDownIcon
          aria-hidden
          className="size-5 text-muted-foreground transition-transform duration-300 ease-out-soft group-open/season:rotate-180"
        />
      </summary>
      <p className="max-w-4xl px-4 pt-1 pb-5 text-pretty md:pr-6 md:pb-7 md:pl-23 xl:pl-28 xl:text-lg">
        {season.story}
      </p>
    </details>
  );
}

function SeasonRow({ season }: { season: MediaSeason }) {
  return (
    <>
      <span className="aspect-2/3 w-15 shrink-0 overflow-hidden rounded-xl bg-card xl:w-19">
        <PosterImage path={season.posterPath} sizes="76px" />
      </span>
      <span className="min-w-0 flex-1">
        <strong className="block text-xl leading-tight font-extrabold wrap-break-word xl:text-3xl">
          {season.name}
        </strong>
        {season.detail ? (
          <span className="mt-1 block text-[0.9375rem] text-muted-foreground xl:text-lg">
            {season.detail}
          </span>
        ) : null}
      </span>
      {season.rating ? (
        <Rating value={season.rating} className="xl:text-xl" />
      ) : null}
    </>
  );
}

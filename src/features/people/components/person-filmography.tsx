import { Tabs } from "@base-ui/react/tabs";
import { useRef } from "react";
import { flushSync } from "react-dom";

import { CardGrid, CardGridItem } from "@/components/layout/card-grid";
import { PageSection } from "@/components/layout/page-section";
import { SectionHeading } from "@/components/layout/section-heading";
import { tabClassName } from "@/components/layout/tab-class-name";
import { Button } from "@/components/ui/button";
import { MediaCard } from "@/features/media/components/media-card";
import type { FilmographyGroup } from "@/features/people/types";
import { useVisitState } from "@/lib/router/use-visit-state";

const TITLES_SHOWN = 12;
const TITLE = "Full filmography";

type FilmographyView = {
  active: FilmographyGroup["id"];
  expanded: FilmographyGroup["id"][];
};

const visits = new Map<string, FilmographyView>();

export function PersonFilmography({ groups }: { groups: FilmographyGroup[] }) {
  const [firstGroup] = groups;
  const [view, setView] = useVisitState<FilmographyView>(visits, {
    active: firstGroup?.id ?? "movies",
    expanded: [],
  });

  if (!firstGroup) {
    return null;
  }

  function grid(group: FilmographyGroup) {
    return (
      <TitleGrid
        titles={group.titles}
        showsAll={view.expanded.includes(group.id)}
        onShowAll={() =>
          setView({ ...view, expanded: [...view.expanded, group.id] })
        }
      />
    );
  }

  return (
    <PageSection>
      <SectionHeading title={TITLE} />
      {groups.length === 1 ? (
        grid(firstGroup)
      ) : (
        <Tabs.Root
          value={view.active}
          onValueChange={(active: FilmographyGroup["id"]) =>
            setView({ ...view, active })
          }
          className="flex flex-col gap-7 md:gap-10"
        >
          <Tabs.List
            activateOnFocus
            aria-label={TITLE}
            className="flex flex-wrap gap-2"
          >
            {groups.map(({ id, label, titles }) => (
              <Tabs.Tab key={id} value={id} className={tabClassName}>
                {label}
                <span className="hidden font-medium opacity-75 md:inline">
                  {titles.length}
                </span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {groups.map((group) => (
            <Tabs.Panel key={group.id} value={group.id} className="rounded-art">
              {grid(group)}
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      )}
    </PageSection>
  );
}

type TitleGridProps = {
  titles: FilmographyGroup["titles"];
  showsAll: boolean;
  onShowAll: () => void;
};

function TitleGrid({ titles, showsAll, onShowAll }: TitleGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const shown = showsAll ? titles : titles.slice(0, TITLES_SHOWN);

  function showAll() {
    flushSync(onShowAll);

    const links = gridRef.current?.querySelectorAll("a");

    links?.[TITLES_SHOWN]?.focus({ preventScroll: true });
  }

  return (
    <div ref={gridRef} className="flex flex-col items-center gap-10">
      <div className="w-full">
        <CardGrid>
          {shown.map((title) => (
            <CardGridItem key={`${title.type}-${title.id}`}>
              <MediaCard
                item={title}
                section="filmography"
                sizes="(min-width: 1280px) 16vw, (min-width: 801px) 30vw, 45vw"
              />
            </CardGridItem>
          ))}
        </CardGrid>
      </div>
      {shown.length < titles.length ? (
        <Button variant="quiet" onClick={showAll}>
          Show all {titles.length}
        </Button>
      ) : null}
    </div>
  );
}

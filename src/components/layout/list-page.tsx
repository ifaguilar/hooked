import type { ReactNode } from "react";

import { CardGrid, PRIORITY_CARD_COUNT } from "@/components/layout/card-grid";
import { ListPagination } from "@/components/layout/list-pagination";
import { Tabs } from "@/components/layout/tabs";
import { TypographyH1 } from "@/components/ui/typography";
import { findList } from "@/config/navigation";
import type { TMDBListResponse } from "@/lib/tmdb/types/api";
import type { FileRouteTypes } from "@/routeTree.gen";

type ListPageProps<T> = {
  list: TMDBListResponse<T>;
  from: FileRouteTypes["fullPaths"];
  renderCard: (item: T, priority: boolean) => ReactNode;
};

export function ListPage<T>({ list, from, renderCard }: ListPageProps<T>) {
  const { group, list: current } = findList(from);

  return (
    <div className="wrap flex flex-col gap-9 pt-[clamp(28px,4vw,64px)]">
      <div className="flex flex-col gap-8">
        <TypographyH1 className="max-w-none text-[clamp(2.75rem,1.4rem+5vw,6.5rem)] leading-[0.92]">
          {current.heading}
        </TypographyH1>
        {group.items.length > 1 ? (
          <Tabs label={group.tabsLabel} items={group.items} />
        ) : null}
      </div>
      <CardGrid>
        {list.results.map((item, index) =>
          renderCard(item, index < PRIORITY_CARD_COUNT),
        )}
      </CardGrid>
      <ListPagination
        currentPage={list.page}
        totalPages={list.total_pages}
        from={from}
      />
    </div>
  );
}

import type { ReactNode } from "react";

import { ListPagination } from "@/components/layout/list-pagination";
import { Tabs } from "@/components/layout/tabs";
import { TypographyH1 } from "@/components/ui/typography";
import { findList } from "@/config/navigation";
import type { FileRouteTypes } from "@/routeTree.gen";

type ListPageProps = {
  from: FileRouteTypes["fullPaths"];
  page: number;
  totalPages: number;
  children: ReactNode;
};

export function ListPage({ from, page, totalPages, children }: ListPageProps) {
  const { group, list } = findList(from);

  return (
    <div className="wrap flex flex-col gap-9 pt-[clamp(28px,4vw,64px)]">
      <div className="relative z-10 flex flex-col gap-8">
        <TypographyH1 className="max-w-none text-[clamp(2.75rem,1.4rem+5vw,6.5rem)] leading-[0.92]">
          {list.heading}
        </TypographyH1>
        {group.items.length > 1 ? (
          <Tabs label={group.tabsLabel} items={group.items} />
        ) : null}
      </div>
      {children}
      <ListPagination currentPage={page} totalPages={totalPages} from={from} />
    </div>
  );
}

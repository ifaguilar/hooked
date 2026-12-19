import type { ReactNode } from "react";

import { CardGrid, PRIORITY_CARD_COUNT } from "@/components/layout/card-grid";
import { ListPagination } from "@/components/layout/list-pagination";
import { PageContainer } from "@/components/layout/page-container";
import { PageSection } from "@/components/layout/page-section";
import { TypographyH2 } from "@/components/ui/typography";
import type { TMDBListResponse } from "@/lib/tmdb/types/api";
import type { FileRouteTypes } from "@/routeTree.gen";

type ListPageProps<T> = {
  heading: string;
  list: TMDBListResponse<T>;
  from: FileRouteTypes["fullPaths"];
  renderCard: (item: T, priority: boolean) => ReactNode;
};

export function ListPage<T>({
  heading,
  list,
  from,
  renderCard,
}: ListPageProps<T>) {
  return (
    <PageContainer>
      <PageSection>
        <TypographyH2>{heading}</TypographyH2>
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
      </PageSection>
    </PageContainer>
  );
}

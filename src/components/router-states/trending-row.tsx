import { useQuery } from "@tanstack/react-query";

import { PageContainer } from "@/components/layout/page-container";
import { mediaQueries } from "@/features/media/api/queries";
import { MediaRow } from "@/features/media/components/media-row";

export function TrendingRow() {
  const { data: trending = [] } = useQuery(mediaQueries.trending());

  if (trending.length === 0) {
    return null;
  }

  return (
    <PageContainer className="pt-0 pb-12 md:pt-0">
      <MediaRow title="Trending today" items={trending} />
    </PageContainer>
  );
}

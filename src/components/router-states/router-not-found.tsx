import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";

import { PageContainer } from "@/components/layout/page-container";
import { MessagePage } from "@/components/router-states/message-page";
import { Button, buttonVariants } from "@/components/ui/button";
import { mediaQueries } from "@/features/media/api/queries";
import { MediaRow } from "@/features/media/components/media-row";
import { SearchTrigger } from "@/features/search/components/search-dialog";

export function RouterNotFound() {
  const { data: trending = [] } = useQuery(mediaQueries.trending());

  return (
    <MessagePage
      mood="surprised"
      title="Page not found"
      text="The address may be wrong, or the page may have been removed."
      actions={
        <>
          <Link to="/" className={buttonVariants()}>
            Go home
          </Link>
          <SearchTrigger render={<Button variant="quiet" />}>
            <SearchIcon />
            Search
          </SearchTrigger>
        </>
      }
    >
      {trending.length > 0 ? (
        <PageContainer className="pt-0 pb-12 md:pt-0">
          <MediaRow title="Trending today" items={trending} />
        </PageContainer>
      ) : null}
    </MessagePage>
  );
}

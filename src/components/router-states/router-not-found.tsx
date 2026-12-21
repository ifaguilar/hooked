import { Link, lazyRouteComponent } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";
import { Suspense } from "react";

import { MessagePage } from "@/components/router-states/message-page";
import { Button, buttonVariants } from "@/components/ui/button";
import { SearchTrigger } from "@/features/search/components/search-dialog";

const TrendingRow = lazyRouteComponent(
  () => import("@/components/router-states/trending-row"),
  "TrendingRow",
);

export function RouterNotFound() {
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
      <Suspense fallback={null}>
        <TrendingRow />
      </Suspense>
    </MessagePage>
  );
}

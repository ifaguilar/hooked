import type { ComponentProps } from "react";

import { CardSkeleton } from "@/components/layout/card-skeleton";
import { RESULTS_PER_PAGE } from "@/config/constants";
import { placeholderKeys } from "@/utils/placeholder-keys";

// Cards visible when a list opens on a phone (two rows of two): their images
// load at once, the rest lazily.
export const PRIORITY_CARD_COUNT = 4;

export function CardGrid({ children }: ComponentProps<"div">) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
      {children}
    </div>
  );
}

export function CardGridSkeleton() {
  return (
    <CardGrid>
      {placeholderKeys(RESULTS_PER_PAGE).map((placeholderKey) => (
        <CardSkeleton key={placeholderKey} />
      ))}
    </CardGrid>
  );
}

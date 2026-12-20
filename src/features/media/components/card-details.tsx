import { StarIcon } from "lucide-react";

import type { MediaListItem } from "@/features/media/types";

type CardDetailsProps = Pick<MediaListItem, "rating" | "date" | "genre">;

export function CardDetails({ rating, date, genre }: CardDetailsProps) {
  if (!rating && !date && !genre) {
    return null;
  }

  return (
    <span className="mt-1 flex flex-wrap gap-x-3.5 gap-y-0.5 text-muted-foreground">
      {rating ? (
        <span className="inline-flex items-center gap-1.5 font-bold text-foreground tabular-nums">
          <StarIcon aria-hidden className="size-4 fill-rating text-rating" />
          <span className="sr-only">Rated </span>
          {rating}
        </span>
      ) : null}
      {date ? <span>{date}</span> : null}
      {genre ? <span>{genre}</span> : null}
    </span>
  );
}

import { Rating } from "@/features/media/components/rating";
import type { MediaListItem } from "@/features/media/types";

type CardDetailsProps = Pick<MediaListItem, "rating" | "date" | "genre">;

export function CardDetails({ rating, date, genre }: CardDetailsProps) {
  if (!rating && !date && !genre) {
    return null;
  }

  return (
    <span className="mt-1 flex flex-wrap gap-x-3.5 gap-y-0.5 text-muted-foreground">
      {rating ? <Rating value={rating} /> : null}
      {date ? <span>{date}</span> : null}
      {genre ? <span>{genre}</span> : null}
    </span>
  );
}

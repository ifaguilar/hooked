import { Rating } from "@/features/media/components/rating";
import type { MediaListItem } from "@/features/media/types";

type CardDetailsProps = Pick<
  MediaListItem,
  "rating" | "date" | "length" | "genre" | "note"
>;

export function CardDetails({
  rating,
  date,
  length,
  genre,
  note,
}: CardDetailsProps) {
  if (!rating && !date && !length && !genre && !note) {
    return null;
  }

  return (
    <span className="mt-1 flex flex-wrap gap-x-3.5 gap-y-0.5 text-muted-foreground">
      {rating ? <Rating value={rating} /> : null}
      {date ? <span>{date}</span> : null}
      {length ? <span>{length}</span> : null}
      {genre ? <span>{genre}</span> : null}
      {note ? <span className="min-w-0 wrap-break-word">{note}</span> : null}
    </span>
  );
}

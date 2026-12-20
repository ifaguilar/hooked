import { Rating } from "@/features/media/components/rating";
import type { MediaPage } from "@/features/media/types";

export function MediaSummary({ page }: { page: MediaPage }) {
  const details = [page.year, page.length, page.genres.join(", ")].filter(
    Boolean,
  );

  return (
    <>
      {page.tagline ? (
        <p className="text-lg font-semibold md:text-xl">{page.tagline}</p>
      ) : null}

      {page.rating || details.length > 0 ? (
        <p className="flex flex-wrap items-center gap-x-4.5 gap-y-1 font-semibold">
          {page.rating ? <Rating value={page.rating} /> : null}
          {details.map((detail) => (
            <span key={detail}>{detail}</span>
          ))}
        </p>
      ) : null}

      {page.overview ? (
        <p className="max-w-[46ch] text-pretty md:text-lg">{page.overview}</p>
      ) : null}
    </>
  );
}

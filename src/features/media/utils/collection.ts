import type { MediaCollection } from "@/features/media/types";
import type { MovieCollection } from "@/lib/tmdb/types/model";
import { formatMediaYear } from "@/utils/format";

const UNDATED = "9999";

export function toCollection(
  collection: MovieCollection | undefined,
): MediaCollection | undefined {
  if (!collection || collection.parts.length <= 1) {
    return undefined;
  }

  return {
    title: collection.name,
    parts: collection.parts
      .toSorted((a, b) =>
        (a.release_date || UNDATED).localeCompare(b.release_date || UNDATED),
      )
      .map((movie) => ({
        id: movie.id,
        title: movie.title,
        year: formatMediaYear(movie.release_date) ?? undefined,
        backdropPath: movie.backdrop_path ?? undefined,
      })),
  };
}

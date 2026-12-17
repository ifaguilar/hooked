import { MAX_RESULTS } from "@/features/search/constants";
import type { SearchResult } from "@/features/search/types";
import type { MultiSearchItem } from "@/lib/tmdb/types/model";
import { formatMediaYear } from "@/utils/format";

function toSearchResult(item: MultiSearchItem): SearchResult | undefined {
  switch (item.media_type) {
    case "movie": {
      return {
        type: "movie",
        id: item.id,
        title: item.title,
        detail: formatMediaYear(item.release_date) ?? undefined,
        imagePath: item.poster_path ?? undefined,
      };
    }

    case "tv": {
      return {
        type: "tv",
        id: item.id,
        title: item.name,
        detail: formatMediaYear(item.first_air_date) ?? undefined,
        imagePath: item.poster_path ?? undefined,
      };
    }

    case "person": {
      return {
        type: "person",
        id: item.id,
        title: item.name,
        detail: item.known_for_department || undefined,
        imagePath: item.profile_path ?? undefined,
      };
    }

    default: {
      return undefined;
    }
  }
}

export function toSearchResults(items: MultiSearchItem[]): SearchResult[] {
  return items
    .filter((item) => !item.adult)
    .map((item) => toSearchResult(item))
    .filter((result) => result !== undefined)
    .slice(0, MAX_RESULTS);
}

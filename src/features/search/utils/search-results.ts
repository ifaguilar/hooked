import { MIN_VOTES } from "@/features/media/utils/cards";
import { MAX_RESULTS } from "@/features/search/constants";
import type { SearchResult } from "@/features/search/types";
import type { MultiSearchItem } from "@/lib/tmdb/types/model";
import { formatMediaYear, formatVoteAverage } from "@/utils/format";

type SearchTitle = Extract<MultiSearchItem, { media_type: "movie" | "tv" }>;
type SearchPerson = Extract<MultiSearchItem, { media_type: "person" }>;

function ratingOf({
  vote_average = 0,
  vote_count = 0,
}: SearchTitle): string | undefined {
  return vote_count >= MIN_VOTES ? formatVoteAverage(vote_average) : undefined;
}

function titleFields(item: SearchTitle) {
  return {
    id: item.id,
    rating: ratingOf(item),
    imagePath: item.poster_path ?? undefined,
    widePath: item.backdrop_path ?? undefined,
  };
}

function knownForNote({ known_for = [] }: SearchPerson): string {
  const [first] = known_for;
  const title = first?.media_type === "movie" ? first.title : first?.name;

  return title ? `Known for ${title}` : "Person";
}

function toSearchResult(item: MultiSearchItem): SearchResult | undefined {
  switch (item.media_type) {
    case "movie": {
      return {
        type: "movie",
        title: item.title,
        year: formatMediaYear(item.release_date) ?? undefined,
        ...titleFields(item),
      };
    }

    case "tv": {
      return {
        type: "tv",
        title: item.name,
        year: formatMediaYear(item.first_air_date) ?? undefined,
        ...titleFields(item),
      };
    }

    case "person": {
      return {
        type: "person",
        id: item.id,
        title: item.name,
        note: knownForNote(item),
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

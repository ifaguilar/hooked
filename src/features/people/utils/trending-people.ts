import { FIRST_PAGE } from "@/config/constants";
import type { PersonCardItem } from "@/features/people/types";
import { toPersonCard } from "@/features/people/utils/cards";
import type { ListPageData } from "@/lib/tmdb/types/api";
import type { Person } from "@/lib/tmdb/types/model";
import { assertPageExists } from "@/lib/tmdb/utils/list-page";

const PEOPLE_PER_PAGE = 24;
const MIN_TITLE_VOTES = 1000;

function isWellKnown({ known_for }: Person): boolean {
  return known_for.some((work) => work.vote_count >= MIN_TITLE_VOTES);
}

export function toTrendingPeoplePage(
  people: Person[],
  page: number,
): ListPageData<PersonCardItem> {
  const unique = new Map(
    people.filter(isWellKnown).map((person) => [person.id, person]),
  );
  const totalPages = Math.ceil(unique.size / PEOPLE_PER_PAGE);
  const start = (page - FIRST_PAGE) * PEOPLE_PER_PAGE;

  assertPageExists(page, totalPages);

  return {
    page,
    totalPages,
    items: [...unique.values()]
      .slice(start, start + PEOPLE_PER_PAGE)
      .map(toPersonCard),
  };
}

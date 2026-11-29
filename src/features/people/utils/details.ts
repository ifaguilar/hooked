import { linkOptions } from "@tanstack/react-router";

import type { Person } from "@/lib/tmdb/types/model";

const KNOWN_FOR_LIMIT = 3;

export function getPersonDetails(person: Person) {
  const knownFor = person.known_for
    ?.map((work) => work.title || work.name)
    .filter(Boolean)
    .slice(0, KNOWN_FOR_LIMIT)
    .join(", ");

  return {
    knownFor,
    linkOptions: linkOptions({
      to: "/people/$personId",
      params: { personId: person.id },
    }),
  };
}

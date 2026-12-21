import type { PersonCardItem } from "@/features/people/types";
import type { Person } from "@/lib/tmdb/types/model";

export function toPersonCard({
  id,
  name,
  profile_path,
  known_for,
}: Person): PersonCardItem {
  return {
    id,
    name,
    profilePath: profile_path ?? undefined,
    knownFor: known_for
      .map((work) => work.title ?? work.name)
      .find((title) => title),
  };
}

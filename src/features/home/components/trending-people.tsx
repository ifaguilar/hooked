import { ScrollRow } from "@/components/layout/scroll-row";
import { SeeAllLink } from "@/components/layout/see-all-link";
import { PersonCard } from "@/features/people/components/person-card";
import type { PersonCardItem } from "@/features/people/types";

export function TrendingPeople({ people }: { people: PersonCardItem[] }) {
  return (
    <ScrollRow
      title="Trending people"
      action={<SeeAllLink to="/people/trending" list="trending people" />}
    >
      {people.map((person) => (
        <li key={person.id} className="w-38 md:w-50">
          <PersonCard person={person} sizes="(min-width: 801px) 200px, 152px" />
        </li>
      ))}
    </ScrollRow>
  );
}

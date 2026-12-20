import {
  CardGrid,
  CardGridItem,
  PRIORITY_CARD_COUNT,
} from "@/components/layout/card-grid";
import { PersonCard } from "@/features/people/components/person-card";
import type { PersonCardItem } from "@/features/people/types";

export function PersonList({ people }: { people: PersonCardItem[] }) {
  return (
    <CardGrid>
      {people.map((person, index) => (
        <CardGridItem key={person.id}>
          <PersonCard person={person} priority={index < PRIORITY_CARD_COUNT} />
        </CardGridItem>
      ))}
    </CardGrid>
  );
}

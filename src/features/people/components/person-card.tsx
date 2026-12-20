import { Link } from "@tanstack/react-router";

import { PosterImage } from "@/features/media/components/poster-image";
import type { PersonCardItem } from "@/features/people/types";

const GRID_SIZES = "(min-width: 1280px) 16vw, (min-width: 801px) 30vw, 45vw";

type PersonCardProps = {
  person: PersonCardItem;
  priority?: boolean;
  sizes?: string;
};

export function PersonCard({
  person,
  priority,
  sizes = GRID_SIZES,
}: PersonCardProps) {
  return (
    <Link
      to="/people/$personId"
      params={{ personId: person.id }}
      data-grow={`list:person-${person.id}`}
      className="group block rounded-art"
    >
      <span
        data-grow-picture
        className="block aspect-4/5 overflow-hidden rounded-art bg-card"
      >
        <PosterImage
          path={person.profilePath}
          kind="profile"
          priority={priority}
          sizes={sizes}
          className="object-top transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      </span>
      <span className="mt-3.5 block">
        <strong className="block leading-tight font-bold text-balance wrap-break-word">
          {person.name}
        </strong>
        {person.knownFor ? (
          <span className="mt-1 block text-muted-foreground">
            {person.knownFor}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

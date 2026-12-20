import { Link } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PosterImage } from "@/features/media/components/poster-image";
import { getPersonDetails } from "@/features/people/utils/details";
import type { Person } from "@/lib/tmdb/types/model";

type PersonCardProps = {
  person: Person;
  priority?: boolean;
};

export function PersonCard({ person, priority }: PersonCardProps) {
  const { knownFor, linkOptions } = getPersonDetails(person);

  return (
    <Link
      {...linkOptions}
      data-grow={`list:person-${person.id}`}
      className="group block rounded-art"
    >
      <Card className="relative h-full overflow-hidden rounded-art pt-0">
        <div data-grow-picture className="relative aspect-2/3 overflow-hidden">
          <PosterImage
            path={person.profile_path}
            kind="profile"
            priority={priority}
            className="transition-transform duration-300 group-hover:scale-105"
          />

          {person.popularity !== undefined ? (
            <Badge
              variant="secondary"
              size="md"
              className="absolute top-3 right-3 border border-white/10 bg-background/90 font-bold shadow-sm backdrop-blur-xl"
            >
              <TrendingUp className="size-3.5" />
              <span>{person.popularity.toFixed(1)}</span>
            </Badge>
          ) : null}
        </div>

        <CardHeader>
          <CardTitle className="truncate text-base font-bold tracking-tight">
            {person.name}
          </CardTitle>
          <CardDescription className="line-clamp-2 min-h-10 text-xs">
            {knownFor ? (
              <span className="line-clamp-1 block" title={knownFor}>
                Known for: {knownFor}
              </span>
            ) : null}
          </CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}

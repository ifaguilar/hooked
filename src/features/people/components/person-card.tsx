import { Link } from "@tanstack/react-router";
import { TrendingUp, User } from "lucide-react";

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
  /** Load the photo at once: for cards visible when the page opens. */
  priority?: boolean;
};

export function PersonCard({ person, priority }: PersonCardProps) {
  const { knownFor, linkOptions } = getPersonDetails(person);

  return (
    <Link {...linkOptions} className="group block rounded-2xl">
      <Card className="relative h-full overflow-hidden border-border/10 bg-card/50 pt-0 shadow-sm backdrop-blur-sm hover:shadow-md">
        <div className="relative aspect-2/3 overflow-hidden">
          {person.profile_path ? (
            <PosterImage
              path={person.profile_path}
              kind="profile"
              priority={priority}
              className="transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-muted/30 transition-transform duration-300 group-hover:scale-105">
              <User className="size-16 stroke-[1.5] text-muted-foreground/50" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />

          {person.popularity !== undefined ? (
            <Badge
              variant="secondary"
              size="md"
              className="absolute top-3 right-3 border border-white/10 bg-background/90 font-bold shadow-sm backdrop-blur-xl"
            >
              <TrendingUp className="size-3.5 text-primary" />
              <span>{person.popularity.toFixed(1)}</span>
            </Badge>
          ) : null}
        </div>

        <CardHeader>
          <CardTitle className="truncate text-base font-bold tracking-tight transition-colors group-hover:text-primary">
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

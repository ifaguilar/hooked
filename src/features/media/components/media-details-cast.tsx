import { Link } from "@tanstack/react-router";
import { UserCircle2 } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselOptions } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import type { CastMember } from "@/lib/tmdb/types/model";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";
import { placeholderKeys } from "@/utils/placeholder-keys";

const carouselOptions: Partial<CarouselOptions> = {
  align: "start",
  slidesToScroll: 3,
};

const MAX_CAST = 20;
const SKELETON_CAST_COUNT = 8;

type MediaDetailsCastProps = {
  cast: CastMember[];
};

export function MediaDetailsCast({ cast }: MediaDetailsCastProps) {
  const topCast = cast.slice(0, MAX_CAST);

  if (topCast.length === 0) {
    return null;
  }

  return (
    <Carousel opts={carouselOptions} aria-label="Top billed cast">
      <CarouselContent className="-ml-3">
        {topCast.map((member) => (
          <CarouselItem
            key={member.id}
            className="basis-1/3 pl-3 sm:basis-1/4 md:basis-1/5 lg:basis-[12.5%]"
          >
            <CastCard member={member} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

function CastCard({ member }: { member: CastMember }) {
  const imageUrl = getTMDBImageUrl(member.profile_path ?? undefined, "w185");

  return (
    <Link
      to="/people/$personId"
      params={{ personId: member.id }}
      className="group flex flex-col items-center gap-2 rounded-2xl text-center"
    >
      <div className="relative size-16 overflow-hidden rounded-full border-2 border-border/20 bg-muted shadow-md sm:size-20 lg:size-24">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            className="size-full object-cover object-top"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <UserCircle2 className="size-10 opacity-40" />
          </div>
        )}
      </div>
      <div className="w-full">
        <p className="truncate text-xs leading-tight font-semibold transition-colors group-hover:text-primary sm:text-sm">
          {member.name}
        </p>
        <p className="truncate text-xs leading-tight text-muted-foreground">
          {member.character}
        </p>
      </div>
    </Link>
  );
}

export function MediaDetailsCastSkeleton() {
  return (
    <Carousel opts={carouselOptions}>
      <CarouselContent className="-ml-3">
        {placeholderKeys(SKELETON_CAST_COUNT).map((placeholderKey) => (
          <CarouselItem
            key={placeholderKey}
            className="basis-1/3 pl-3 sm:basis-1/4 md:basis-1/5 lg:basis-[12.5%]"
          >
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="size-16 rounded-full sm:size-20 lg:size-24" />
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-12" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

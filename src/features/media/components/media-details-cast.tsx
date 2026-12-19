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
import type { MediaPageCastMember } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

const carouselOptions: Partial<CarouselOptions> = {
  align: "start",
  slidesToScroll: 3,
};

type MediaDetailsCastProps = {
  cast: MediaPageCastMember[];
};

export function MediaDetailsCast({ cast }: MediaDetailsCastProps) {
  return (
    <Carousel opts={carouselOptions} aria-label="Top billed cast">
      <CarouselContent className="-ml-3">
        {cast.map((member) => (
          <CarouselItem
            key={member.creditId}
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

function CastCard({ member }: { member: MediaPageCastMember }) {
  const imageUrl = getTMDBImageUrl(member.profilePath, "w185");

  return (
    <Link
      to="/people/$personId"
      params={{ personId: member.personId }}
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

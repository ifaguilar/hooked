import { Link } from "@tanstack/react-router";
import { PlayCircle, StarIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TypographyH1 } from "@/components/ui/typography";
import { BackdropImage } from "@/features/media/components/backdrop-image";
import type { MediaItem } from "@/features/media/types";
import { getMediaDetails } from "@/features/media/utils/details";
import { cn } from "@/utils/cn";
import { formatMediaYear, formatVoteAverage } from "@/utils/format";

export function MediaHero(props: MediaItem) {
  const { media } = props;

  const { title, date, linkOptions } = getMediaDetails(props);
  const year = formatMediaYear(date);
  const rating = formatVoteAverage(media.vote_average);

  return (
    <div className="relative flex min-h-[80svh] w-full flex-col justify-end overflow-hidden bg-muted">
      <BackdropImage path={media.backdrop_path} className="object-top" />
      <div className="absolute inset-0 bg-linear-to-r from-background/40 via-transparent to-transparent" />

      {/* Text sits on a near-solid band that grows with it, so it stays readable over any image. */}
      <div className="relative bg-linear-to-t from-background to-background/90">
        <div className="absolute inset-x-0 bottom-full h-32 bg-linear-to-t from-background/90 to-transparent" />
        <div className="container mx-auto flex flex-col gap-4 p-6 md:p-12 lg:p-16">
          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              size="lg"
              className="border border-white/10 bg-background/90 font-semibold shadow-sm backdrop-blur-xl"
            >
              <StarIcon className="fill-primary text-primary" />
              <span>{rating}</span>
            </Badge>
            <span className="text-muted-foreground">•</span>
            <span className="font-semibold tracking-wide text-muted-foreground">
              {year}
            </span>
          </div>

          <TypographyH1 className="md:text-5xl lg:text-6xl">
            {title}
          </TypographyH1>

          <p className="line-clamp-3 max-w-2xl text-lg leading-relaxed font-medium text-muted-foreground">
            {media.overview}
          </p>

          <Link
            {...linkOptions}
            className={cn(
              buttonVariants({
                size: "lg",
              }),
              "mt-4 h-12 self-start rounded-full px-8 text-base font-semibold",
            )}
          >
            <PlayCircle className="size-5" />
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export function MediaHeroSkeleton() {
  return (
    <div className="relative h-[80svh] w-full overflow-hidden bg-muted">
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />

      <div className="absolute inset-0 container mx-auto flex flex-col justify-end gap-4 p-6 md:p-12 lg:p-16">
        <Skeleton className="h-6 w-32 rounded-full bg-secondary/50" />
        <Skeleton className="h-12 w-3/4 bg-secondary/50 md:h-20" />
        <Skeleton className="h-20 w-1/2 bg-secondary/50" />
        <Skeleton className="h-12 w-40 rounded-full bg-secondary/50" />
      </div>
    </div>
  );
}

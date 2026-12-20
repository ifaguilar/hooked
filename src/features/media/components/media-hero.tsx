import { Link } from "@tanstack/react-router";
import { PlayCircle, StarIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { TypographyH1 } from "@/components/ui/typography";
import { BackdropImage } from "@/features/media/components/backdrop-image";
import type { MediaListItem } from "@/features/media/types";
import { mediaLink } from "@/features/media/utils/media-link";
import { cn } from "@/utils/cn";

export function MediaHero({ item }: { item: MediaListItem }) {
  return (
    <div className="under-header relative flex min-h-[80svh] w-full flex-col justify-end overflow-hidden bg-muted">
      <BackdropImage path={item.backdropPath} className="object-top" />
      <div className="absolute inset-0 bg-linear-to-r from-background/40 via-transparent to-transparent" />

      <div className="relative bg-linear-to-t from-background to-background/90">
        <div className="absolute inset-x-0 bottom-full h-32 bg-linear-to-t from-background/90 to-transparent" />
        <div className="wrap flex flex-col gap-4 pb-10">
          <div className="flex items-center gap-3">
            {item.rating ? (
              <>
                <Badge
                  variant="secondary"
                  size="lg"
                  className="border border-white/10 bg-background/90 font-semibold shadow-sm backdrop-blur-xl"
                >
                  <StarIcon className="fill-rating text-rating" />
                  <span>{item.rating}</span>
                </Badge>
                <span className="text-muted-foreground">•</span>
              </>
            ) : null}
            <span className="font-semibold tracking-wide text-muted-foreground">
              {item.date}
            </span>
          </div>

          <TypographyH1 className="md:text-5xl lg:text-6xl">
            {item.title}
          </TypographyH1>

          <p className="line-clamp-3 max-w-2xl text-lg leading-relaxed font-medium text-muted-foreground">
            {item.overview}
          </p>

          <Link
            {...mediaLink(item)}
            className={cn(buttonVariants(), "mt-4 self-start")}
          >
            <PlayCircle className="size-5" />
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

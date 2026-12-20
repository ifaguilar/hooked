import { StarIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TypographyH1 } from "@/components/ui/typography";
import { BackdropImage } from "@/features/media/components/backdrop-image";
import { PosterImage } from "@/features/media/components/poster-image";
import type { MediaPage } from "@/features/media/types";

type MediaDetailsHeroProps = {
  page: MediaPage;
};

export function MediaDetailsHero({ page }: MediaDetailsHeroProps) {
  return (
    <div className="under-header relative flex min-h-[70svh] w-full flex-col justify-end overflow-hidden bg-muted">
      <BackdropImage path={page.backdropPath} isGrowTarget />
      <div className="absolute inset-0 bg-linear-to-r from-background/80 via-transparent to-transparent" />

      <div
        data-grow-copy
        className="relative bg-linear-to-t from-background to-background/90"
      >
        <div className="absolute inset-x-0 bottom-full h-32 bg-linear-to-t from-background/90 to-transparent" />
        <div className="wrap flex flex-col gap-6 pb-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-10">
            {page.posterPath ? (
              <div
                data-grow-target={page.backdropPath ? undefined : true}
                className="hidden shrink-0 md:block"
              >
                <PosterImage
                  path={page.posterPath}
                  sizes="(min-width: 1024px) 214px, 192px"
                  className="h-72 w-auto rounded-art lg:h-80"
                />
              </div>
            ) : null}

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  size="lg"
                  className="border border-white/10 bg-background/90 font-semibold shadow-sm backdrop-blur-xl"
                >
                  <StarIcon className="fill-rating text-rating" />
                  <span>{page.rating}</span>
                </Badge>
                {page.year && (
                  <>
                    <span aria-hidden className="text-muted-foreground">
                      •
                    </span>
                    <span className="font-semibold tracking-wide text-muted-foreground">
                      {page.year}
                    </span>
                  </>
                )}
                {page.length && (
                  <>
                    <span aria-hidden className="text-muted-foreground">
                      •
                    </span>
                    <span className="font-semibold tracking-wide text-muted-foreground">
                      {page.length}
                    </span>
                  </>
                )}
              </div>

              <TypographyH1 className="text-4xl md:text-5xl lg:text-6xl">
                {page.title}
              </TypographyH1>

              {page.tagline && (
                <p className="text-lg font-medium text-muted-foreground italic">
                  &ldquo;{page.tagline}&rdquo;
                </p>
              )}

              {page.genres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {page.genres.map((genre) => (
                    <Badge key={genre} variant="secondary" size="md">
                      {genre}
                    </Badge>
                  ))}
                </div>
              )}

              <p className="line-clamp-4 max-w-2xl text-base leading-relaxed font-medium text-muted-foreground md:text-lg">
                {page.overview}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

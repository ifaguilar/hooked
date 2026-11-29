import { Link } from "@tanstack/react-router";
import { StarIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PosterImage } from "@/features/media/components/poster-image";
import type { MediaItem } from "@/features/media/types";
import { getMediaDetails } from "@/features/media/utils/details";
import { formatMediaYear, formatVoteAverage } from "@/utils/format";

type MediaCardProps = MediaItem & {
  /** Load the poster at once: for cards visible when the page opens. */
  priority?: boolean;
};

export function MediaCard({ priority, ...props }: MediaCardProps) {
  const { media } = props;

  const { title, date, linkOptions } = getMediaDetails(props);
  const year = formatMediaYear(date);

  return (
    <Link {...linkOptions} className="group block rounded-2xl">
      <Card className="border-border/10 bg-card/50 relative h-full overflow-hidden pt-0 shadow-sm backdrop-blur-sm hover:shadow-md">
        <div className="relative aspect-2/3 overflow-hidden">
          <PosterImage
            path={media.poster_path}
            priority={priority}
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />

          <Badge
            variant="secondary"
            size="md"
            className="bg-background/90 absolute top-3 right-3 border border-white/10 font-bold shadow-sm backdrop-blur-xl"
          >
            <StarIcon className="fill-primary text-primary" />
            <span>{formatVoteAverage(media.vote_average)}</span>
          </Badge>
        </div>

        <CardHeader>
          <CardTitle className="group-hover:text-primary truncate text-base font-bold tracking-tight transition-colors">
            {title}
          </CardTitle>
          <CardDescription>{year}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}

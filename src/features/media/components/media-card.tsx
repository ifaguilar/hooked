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
import type { MediaCardItem } from "@/features/media/types";
import { getMediaDetails } from "@/features/media/utils/details";
import { formatMediaYear, formatVoteAverage } from "@/utils/format";

type MediaCardProps = MediaCardItem & {
  /** Load the poster at once: for cards visible when the page opens. */
  priority?: boolean;
};

export function MediaCard({ priority, ...props }: MediaCardProps) {
  const { media } = props;

  const { title, date, linkOptions } = getMediaDetails(props);
  const year = formatMediaYear(date);

  return (
    <Link {...linkOptions} className="group block h-full rounded-2xl">
      <Card className="relative h-full overflow-hidden border-border/10 bg-card/50 pt-0 shadow-sm backdrop-blur-sm hover:shadow-md">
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
            className="absolute top-3 right-3 border border-white/10 bg-background/90 font-bold shadow-sm backdrop-blur-xl"
          >
            <StarIcon className="fill-primary text-primary" />
            <span>{formatVoteAverage(media.vote_average)}</span>
          </Badge>
        </div>

        <CardHeader>
          <CardTitle className="line-clamp-2 text-base font-bold tracking-tight transition-colors group-hover:text-primary">
            {title}
          </CardTitle>
          <CardDescription>{year}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}

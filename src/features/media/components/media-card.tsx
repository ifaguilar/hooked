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
  section: string;
  priority?: boolean;
};

export function MediaCard({ section, priority, ...props }: MediaCardProps) {
  const { media } = props;

  const { title, date, linkOptions } = getMediaDetails(props);
  const year = formatMediaYear(date);

  return (
    <Link
      {...linkOptions}
      data-grow={`${section}:${props.type}-${media.id}`}
      className="group block h-full rounded-art"
    >
      <Card className="relative h-full overflow-hidden rounded-art pt-0">
        <div data-grow-picture className="relative aspect-2/3 overflow-hidden">
          <PosterImage
            path={media.poster_path}
            priority={priority}
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <Badge
            variant="secondary"
            size="md"
            className="absolute top-3 right-3 border border-white/10 bg-background/90 font-bold shadow-sm backdrop-blur-xl"
          >
            <StarIcon className="fill-rating text-rating" />
            <span>{formatVoteAverage(media.vote_average)}</span>
          </Badge>
        </div>

        <CardHeader>
          <CardTitle className="line-clamp-2 text-base font-bold tracking-tight">
            {title}
          </CardTitle>
          <CardDescription>{year}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}

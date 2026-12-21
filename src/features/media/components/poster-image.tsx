import { Picture } from "@/components/layout/picture";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

const POSTER_WIDTH = 342;
const POSTER_HEIGHT = 513;

const SIZES = {
  poster: { src: "w342", srcSet: ["w185", "w342", "w500"] },
  large: { src: "w500", srcSet: ["w342", "w500", "w780"] },
  profile: { src: "h632", srcSet: ["w185", "h632"] },
} as const;

type PosterImageProps = {
  path: string | null | undefined;
  kind?: keyof typeof SIZES;
  priority?: boolean;
  releasesHold?: boolean;
  sizes: string;
  className?: string;
};

export function PosterImage({
  path,
  kind = "poster",
  priority,
  releasesHold,
  sizes,
  className,
}: PosterImageProps) {
  return (
    <Picture
      src={getTMDBImageUrl(path, SIZES[kind].src)}
      srcSet={getTMDBImageSrcSet(path, SIZES[kind].srcSet)}
      sizes={sizes}
      releasesHold={releasesHold}
      width={POSTER_WIDTH}
      height={POSTER_HEIGHT}
      loading={priority ? "eager" : "lazy"}
      className={cn("size-full object-cover", className)}
    />
  );
}

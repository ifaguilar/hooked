import { Picture } from "@/components/layout/picture";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

const POSTER_WIDTH = 342;
const POSTER_HEIGHT = 513;

const CARD_SIZES = "(min-width: 1024px) 20vw, (min-width: 768px) 25vw, 50vw";

const SIZES = {
  poster: { src: "w342", srcSet: ["w185", "w342", "w500"] },
  profile: { src: "h632", srcSet: ["w185", "h632"] },
} as const;

type PosterImageProps = {
  path: string | null | undefined;
  kind?: keyof typeof SIZES;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function PosterImage({
  path,
  kind = "poster",
  priority,
  sizes = CARD_SIZES,
  className,
}: PosterImageProps) {
  return (
    <Picture
      src={getTMDBImageUrl(path, SIZES[kind].src)}
      srcSet={getTMDBImageSrcSet(path, SIZES[kind].srcSet)}
      sizes={sizes}
      width={POSTER_WIDTH}
      height={POSTER_HEIGHT}
      loading={priority ? "eager" : "lazy"}
      className={cn("size-full object-cover", className)}
    />
  );
}

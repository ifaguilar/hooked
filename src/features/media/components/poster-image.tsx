import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

// 2:3, so the browser reserves the slot before the image loads.
const POSTER_WIDTH = 342;
const POSTER_HEIGHT = 513;

// Card grids and rows: 2 columns on phones, 4 on tablets, 5 on desktops.
const CARD_SIZES = "(min-width: 1024px) 20vw, (min-width: 768px) 25vw, 50vw";

// TMDB serves posters and profile photos in different sizes.
const SIZES = {
  poster: { src: "w342", srcSet: ["w185", "w342", "w500"] },
  profile: { src: "h632", srcSet: ["w185", "h632"] },
} as const;

type PosterImageProps = {
  path: string | null | undefined;
  kind?: keyof typeof SIZES;
  /** Load at once: only for cards visible when the page opens. */
  priority?: boolean;
  sizes?: string;
  className?: string;
};

// Decorative: the card's title names the link.
export function PosterImage({
  path,
  kind = "poster",
  priority,
  sizes = CARD_SIZES,
  className,
}: PosterImageProps) {
  if (!path) {
    return null;
  }

  return (
    <img
      src={getTMDBImageUrl(path, SIZES[kind].src)}
      srcSet={getTMDBImageSrcSet(path, SIZES[kind].srcSet)}
      sizes={sizes}
      width={POSTER_WIDTH}
      height={POSTER_HEIGHT}
      alt=""
      loading={priority ? "eager" : "lazy"}
      className={cn("size-full object-cover", className)}
    />
  );
}

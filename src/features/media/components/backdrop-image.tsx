import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

type BackdropImageProps = {
  path: string | null | undefined;
  className?: string;
};

// The hero backdrop is the page's largest paint: fetched first, never lazy.
// Decorative: the title is in the heading next to it.
export function BackdropImage({ path, className }: BackdropImageProps) {
  if (!path) {
    return null;
  }

  return (
    <img
      src={getTMDBImageUrl(path, "w1280")}
      srcSet={getTMDBImageSrcSet(path, ["w780", "w1280"])}
      sizes="100vw"
      alt=""
      fetchPriority="high"
      className={cn("absolute inset-0 size-full object-cover", className)}
    />
  );
}

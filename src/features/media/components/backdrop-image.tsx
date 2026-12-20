import { Picture } from "@/components/layout/picture";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

type BackdropImageProps = {
  path: string | null | undefined;
  className?: string;
  isGrowTarget?: boolean;
};

export function BackdropImage({
  path,
  className,
  isGrowTarget,
}: BackdropImageProps) {
  if (!path) {
    return null;
  }

  return (
    <>
      <div
        data-grow-target={isGrowTarget || undefined}
        style={{ backgroundImage: `url(${getTMDBImageUrl(path, "w300")})` }}
        className="absolute inset-0 bg-cover bg-center"
      >
        <Picture
          src={getTMDBImageUrl(path, "w1280")}
          srcSet={getTMDBImageSrcSet(path, ["w780", "w1280"])}
          sizes="100vw"
          fetchPriority="high"
          fallback={null}
          className={cn("size-full object-cover", className)}
        />
      </div>
      <div className="hero-menu-shade absolute inset-x-0 top-0" />
    </>
  );
}

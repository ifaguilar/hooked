import { clientEnv } from "@/config/client-env";
import type {
  TMDBImageSize,
  TMDBProfileSize,
} from "@/lib/tmdb/types/image-sizes";

type TMDBSize = TMDBImageSize | TMDBProfileSize | "original";

// Rendered width of each size; h632 is a 632 px tall 2:3 profile photo.
const TMDB_SIZE_WIDTHS: Record<Exclude<TMDBSize, "original">, number> = {
  w45: 45,
  w92: 92,
  w154: 154,
  w185: 185,
  w300: 300,
  w342: 342,
  w500: 500,
  w780: 780,
  w1280: 1280,
  w1920: 1920,
  h632: 421,
};

export function getTMDBImageUrl(
  path: string | null | undefined,
  size: TMDBSize,
): string | undefined {
  if (!path) {
    return undefined;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${clientEnv.VITE_TMDB_IMAGE_BASE_URL}${size}${normalizedPath}`;
}

/** A `srcset` so the browser downloads the smallest size that fits the slot. */
export function getTMDBImageSrcSet(
  path: string | null | undefined,
  sizes: readonly Exclude<TMDBSize, "original">[],
): string | undefined {
  if (!path) {
    return undefined;
  }

  return sizes
    .map((size) => `${getTMDBImageUrl(path, size)} ${TMDB_SIZE_WIDTHS[size]}w`)
    .join(", ");
}

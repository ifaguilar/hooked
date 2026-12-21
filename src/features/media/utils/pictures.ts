import type { MediaLogo } from "@/features/media/types";
import type { MovieDetails, TvShowDetails } from "@/lib/tmdb/types/model";

const MIN_PICTURE_WIDTH = 1920;
const MAX_SCENES = 6;

type PictureSource = Pick<
  MovieDetails | TvShowDetails,
  "images" | "backdrop_path"
>;

function toLogo({ images }: PictureSource): MediaLogo | undefined {
  const logo = images.logos.find((image) => image.iso_639_1 === "en");

  return logo && logo.width > 0 && logo.height > 0
    ? { path: logo.file_path, ratio: logo.width / logo.height }
    : undefined;
}

export function largePictures({
  images,
}: Pick<PictureSource, "images">): string[] {
  return images.backdrops
    .filter((image) => !image.iso_639_1 && image.width >= MIN_PICTURE_WIDTH)
    .map((image) => image.file_path);
}

export function toPictures(source: PictureSource) {
  const [main, ...others] = largePictures(source);

  return {
    picturePath: main ?? source.backdrop_path ?? undefined,
    logo: toLogo(source),
    scenes: others.slice(0, MAX_SCENES),
  };
}

import { Picture } from "@/components/layout/picture";

const PREVIEW_URL = "https://i.ytimg.com/vi";
const MIN_PREVIEW_WIDTH = 480;

type VideoPictureProps = {
  videoKey: string;
  className?: string;
};

export function VideoPicture({ videoKey, className }: VideoPictureProps) {
  const folder = `${PREVIEW_URL}/${encodeURIComponent(videoKey)}`;

  return (
    <Picture
      src={`${folder}/maxresdefault.jpg`}
      minWidth={MIN_PREVIEW_WIDTH}
      width={1280}
      height={720}
      loading="lazy"
      className={className}
      fallback={
        <Picture
          src={`${folder}/hqdefault.jpg`}
          loading="lazy"
          className={className}
        />
      }
    />
  );
}

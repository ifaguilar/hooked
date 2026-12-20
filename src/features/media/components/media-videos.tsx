import { PlayIcon } from "lucide-react";

import { PageSection } from "@/components/layout/page-section";
import { SectionHeading } from "@/components/layout/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Glow } from "@/features/media/components/glow";
import { VideoPicture } from "@/features/media/components/video-picture";
import type { MediaVideo } from "@/features/media/types";
import { cn } from "@/utils/cn";

type MediaVideosProps = {
  videos: MediaVideo[];
  onPlay: (video: MediaVideo) => void;
};

export function MediaVideos({ videos, onPlay }: MediaVideosProps) {
  const [first, ...others] = videos;

  if (!first) {
    return null;
  }

  if (others.length === 0) {
    return <SingleVideo video={first} onPlay={onPlay} />;
  }

  return (
    <PageSection>
      <SectionHeading title="Trailers and videos" />
      <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-4 md:gap-x-5 md:gap-y-7">
        {videos.map((video) => (
          <li
            key={video.id}
            className="group/item first:col-span-2 md:first:row-span-2"
          >
            <button
              type="button"
              onClick={() => onPlay(video)}
              className="group block w-full rounded-art text-left"
            >
              <span className="relative block aspect-video overflow-hidden rounded-art bg-card">
                <VideoPicture
                  videoKey={video.key}
                  className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-control bg-primary text-primary-foreground transition-transform duration-300 ease-out-soft group-first/item:size-14 group-hover:scale-110 forced-colors:border">
                  <PlayIcon aria-hidden className="size-5 fill-current" />
                </span>
              </span>
              <span className="sr-only">Play </span>
              <strong className="mt-3.5 block leading-tight font-bold text-balance wrap-break-word group-first/item:text-xl md:group-first/item:text-2xl">
                {video.name}
              </strong>
              <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                {video.detail}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}

type SingleVideoProps = {
  video: MediaVideo;
  onPlay: (video: MediaVideo) => void;
};

function SingleVideo({ video, onPlay }: SingleVideoProps) {
  const kind = video.isTrailer ? "Trailer" : "Video";

  return (
    <PageSection>
      <SectionHeading title={kind} />
      <button
        type="button"
        onClick={() => onPlay(video)}
        className="group grid w-full items-center gap-5 rounded-art text-left md:grid-cols-[2fr_1fr] md:gap-[5vw]"
      >
        <span className="relative isolate block">
          <Glow
            src={`https://i.ytimg.com/vi/${encodeURIComponent(video.key)}/hqdefault.jpg`}
          />
          <span className="block aspect-video overflow-hidden rounded-frame bg-card">
            <VideoPicture
              videoKey={video.key}
              className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
            />
          </span>
        </span>
        <span className="relative flex flex-col items-start">
          <strong className="text-3xl leading-tight font-extrabold text-balance wrap-break-word xl:text-4xl">
            {video.name}
          </strong>
          <span className="mt-2.5 text-lg text-muted-foreground">
            {video.detail}
          </span>
          <span
            className={cn(
              buttonVariants(),
              "mt-5 group-hover:bg-primary-hover md:mt-7",
            )}
          >
            <PlayIcon aria-hidden className="fill-current" />
            Watch {kind.toLowerCase()}
          </span>
        </span>
      </button>
    </PageSection>
  );
}

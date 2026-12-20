import { PlayIcon } from "lucide-react";

import { PageSection } from "@/components/layout/page-section";
import { SectionHeading } from "@/components/layout/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Glow } from "@/features/media/components/glow";
import {
  VideoCard,
  VideoCardGrid,
  VideoCardGridItem,
} from "@/features/media/components/video-card";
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
      <VideoCardGrid>
        {videos.map((video) => (
          <VideoCardGridItem key={video.id}>
            <VideoCard
              title={video.name}
              detail={video.detail}
              picture={
                <VideoPicture
                  videoKey={video.key}
                  className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              }
              onPlay={() => onPlay(video)}
            />
          </VideoCardGridItem>
        ))}
      </VideoCardGrid>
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

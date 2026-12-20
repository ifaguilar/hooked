import { PlayIcon } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import type { MediaPage, MediaVideo } from "@/features/media/types";
import { WHERE_TO_WATCH_ID } from "@/features/watch/components/where-to-watch";

type MediaActionsProps = {
  page: MediaPage;
  onPlay: (video: MediaVideo) => void;
};

export function MediaActions({ page, onPlay }: MediaActionsProps) {
  const trailer = page.videos.find((video) => video.isTrailer);

  if (!trailer && !page.hasServices) {
    return null;
  }

  return (
    <div className="mt-2 flex flex-wrap gap-3">
      {trailer ? (
        <Button onClick={() => onPlay(trailer)} className="px-4.5 md:px-6">
          <PlayIcon aria-hidden className="fill-current" />
          Watch trailer
        </Button>
      ) : null}
      {page.hasServices ? (
        <a
          href={`#${WHERE_TO_WATCH_ID}`}
          className={buttonVariants({
            variant: "quiet",
            className: "px-4.5 md:px-6",
          })}
        >
          Where to watch
        </a>
      ) : null}
    </div>
  );
}

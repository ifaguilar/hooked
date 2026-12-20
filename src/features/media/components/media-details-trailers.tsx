import { PlayIcon } from "lucide-react";
import { useState } from "react";

import { Picture } from "@/components/layout/picture";
import { ScrollRow } from "@/components/layout/scroll-row";
import type { MediaPageTrailer } from "@/features/media/types";

type MediaDetailsTrailersProps = {
  trailers: MediaPageTrailer[];
};

export function MediaDetailsTrailers({ trailers }: MediaDetailsTrailersProps) {
  return (
    <ScrollRow title="Trailers">
      {trailers.map((trailer) => (
        <li key={trailer.id} className="w-[80vw] max-w-140">
          <TrailerCard trailer={trailer} />
        </li>
      ))}
    </ScrollRow>
  );
}

function TrailerCard({ trailer }: { trailer: MediaPageTrailer }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = encodeURIComponent(trailer.key);

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-video overflow-hidden rounded-art bg-muted">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={trailer.name}
            allow="autoplay; encrypted-media; picture-in-picture"
            sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
            allowFullScreen
            className="size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="group/play absolute inset-0 size-full focus-visible:-outline-offset-3"
          >
            <Picture
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              loading="lazy"
              className="size-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover/play:bg-black/40">
              <PlayIcon className="size-14 fill-white text-white drop-shadow-lg" />
            </span>
            <span className="sr-only">Play {trailer.name}</span>
          </button>
        )}
      </div>
      <p className="truncate text-sm font-medium text-muted-foreground">
        {trailer.name}
      </p>
    </div>
  );
}

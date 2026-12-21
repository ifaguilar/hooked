import { useState } from "react";

import { PageContainer } from "@/components/layout/page-container";
import { PictureHold } from "@/components/layout/picture-hold";
import { MediaAbout } from "@/features/media/components/media-about";
import { MediaActions } from "@/features/media/components/media-actions";
import { MediaCollection } from "@/features/media/components/media-collection";
import { MediaDetailsCast } from "@/features/media/components/media-details-cast";
import { MediaRow } from "@/features/media/components/media-row";
import { MediaScenes } from "@/features/media/components/media-scenes";
import { MediaSeasons } from "@/features/media/components/media-seasons";
import { MediaStage } from "@/features/media/components/media-stage";
import { MediaVideos } from "@/features/media/components/media-videos";
import { PosterStage } from "@/features/media/components/poster-stage";
import { VideoDialog } from "@/features/media/components/video-dialog";
import type { MediaPage, MediaVideo } from "@/features/media/types";
import { WhereToWatch } from "@/features/watch/components/where-to-watch";

type MediaDetailsPageProps = {
  page: MediaPage;
};

export function MediaDetailsPage({ page }: MediaDetailsPageProps) {
  const [video, setVideo] = useState<MediaVideo>();
  const [isPlaying, setIsPlaying] = useState(false);
  const Stage = page.picturePath ? MediaStage : PosterStage;
  const watch = page.hasServices ? (
    <WhereToWatch type={page.type} id={page.id} />
  ) : null;

  function play(next: MediaVideo) {
    setVideo(next);
    setIsPlaying(true);
  }

  return (
    <PictureHold enabled={Boolean(page.picturePath ?? page.posterPath)}>
      <Stage page={page} actions={<MediaActions page={page} onPlay={play} />} />

      <PageContainer className="pt-[clamp(72px,9vw,128px)] md:pt-[clamp(72px,9vw,128px)]">
        {page.picturePath ? <MediaAbout page={page} watch={watch} /> : watch}

        <MediaSeasons seasons={page.seasons} posterPath={page.posterPath} />

        {page.cast.length > 0 ? <MediaDetailsCast cast={page.cast} /> : null}

        <MediaVideos videos={page.videos} onPlay={play} />

        <MediaScenes title={page.title} scenes={page.scenes} />

        {page.collection ? (
          <MediaCollection collection={page.collection} currentId={page.id} />
        ) : null}

        {page.suggestions.items.length > 0 ? (
          <MediaRow
            title={page.suggestions.title}
            items={page.suggestions.items}
          />
        ) : null}
      </PageContainer>

      <VideoDialog
        video={video}
        open={isPlaying}
        onClose={() => setIsPlaying(false)}
      />
    </PictureHold>
  );
}

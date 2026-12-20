import { PageSection } from "@/components/layout/page-section";
import { Picture } from "@/components/layout/picture";
import { ScrollRow } from "@/components/layout/scroll-row";
import { SectionHeading } from "@/components/layout/section-heading";
import type { NewTrailer } from "@/features/home/types";
import {
  VideoCard,
  VideoCardGrid,
  VideoCardGridItem,
} from "@/features/media/components/video-card";
import type { MediaVideo } from "@/features/media/types";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";

const TITLE = "New trailers";
const GRID_SIZE = 5;

type NewTrailersProps = {
  trailers: NewTrailer[];
  onPlay: (title: string, video: MediaVideo) => void;
};

export function NewTrailers({ trailers, onPlay }: NewTrailersProps) {
  if (trailers.length < GRID_SIZE) {
    return (
      <ScrollRow title={TITLE}>
        {trailers.map((trailer) => (
          <li key={trailer.movieId} className="w-64 md:w-105">
            <TrailerCard
              trailer={trailer}
              sizes="(min-width: 801px) 420px, 256px"
              onPlay={onPlay}
            />
          </li>
        ))}
      </ScrollRow>
    );
  }

  return (
    <PageSection>
      <SectionHeading title={TITLE} />
      <VideoCardGrid>
        {trailers.map((trailer, index) => (
          <VideoCardGridItem key={trailer.movieId}>
            <TrailerCard
              trailer={trailer}
              sizes={
                index === 0
                  ? "(min-width: 801px) 46vw, 92vw"
                  : "(min-width: 801px) 22vw, 45vw"
              }
              onPlay={onPlay}
            />
          </VideoCardGridItem>
        ))}
      </VideoCardGrid>
    </PageSection>
  );
}

type TrailerCardProps = {
  trailer: NewTrailer;
  sizes: string;
  onPlay: NewTrailersProps["onPlay"];
};

function TrailerCard({ trailer, sizes, onPlay }: TrailerCardProps) {
  const { title, picturePath, video } = trailer;

  return (
    <VideoCard
      title={title}
      detail={video.name}
      picture={
        <Picture
          src={getTMDBImageUrl(picturePath, "w780")}
          srcSet={getTMDBImageSrcSet(picturePath, ["w300", "w780", "w1280"])}
          sizes={sizes}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      }
      onPlay={() => onPlay(title, video)}
    />
  );
}

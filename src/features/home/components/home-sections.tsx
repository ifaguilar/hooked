import { useState } from "react";

import { PageContainer } from "@/components/layout/page-container";
import { SeeAllLink } from "@/components/layout/see-all-link";
import { ComingSoon } from "@/features/home/components/coming-soon";
import { FeaturedTitles } from "@/features/home/components/featured-titles";
import { NewTrailers } from "@/features/home/components/new-trailers";
import { TrendingChart } from "@/features/home/components/trending-chart";
import { TrendingPeople } from "@/features/home/components/trending-people";
import { TvWorthStarting } from "@/features/home/components/tv-worth-starting";
import type { HomePage } from "@/features/home/types";
import { MediaRow } from "@/features/media/components/media-row";
import { VideoDialog } from "@/features/media/components/video-dialog";
import type { MediaVideo } from "@/features/media/types";

export function HomeSections({ page }: { page: HomePage }) {
  const [video, setVideo] = useState<MediaVideo>();
  const [isPlaying, setIsPlaying] = useState(false);

  function play(title: string, next: MediaVideo) {
    setVideo({ ...next, name: title });
    setIsPlaying(true);
  }

  return (
    <>
      <FeaturedTitles titles={page.featured} onPlay={play} />

      <PageContainer className="pt-18 md:pt-24 xl:pt-32">
        <TrendingChart titles={page.trending} />

        {page.inCinemas.length > 0 ? (
          <MediaRow
            title="In cinemas now"
            items={page.inCinemas}
            large
            action={
              <SeeAllLink to="/movies/now-playing" list="movies in cinemas" />
            }
          />
        ) : null}

        {page.newTrailers.length > 0 ? (
          <NewTrailers trailers={page.newTrailers} onPlay={play} />
        ) : null}

        {page.comingSoon.length > 0 ? (
          <ComingSoon movies={page.comingSoon} />
        ) : null}

        {page.tvWorthStarting.length > 0 ? (
          <TvWorthStarting tvShows={page.tvWorthStarting} />
        ) : null}

        {page.people.length > 0 ? (
          <TrendingPeople people={page.people} />
        ) : null}
      </PageContainer>

      <VideoDialog
        video={video}
        open={isPlaying}
        onClose={() => setIsPlaying(false)}
      />
    </>
  );
}

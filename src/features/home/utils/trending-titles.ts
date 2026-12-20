import type { FeaturedTitle, HomeTitle } from "@/features/home/types";
import { titleKey, toHomeCard } from "@/features/home/utils/home-details";
import type { DetailsByTitle } from "@/features/home/utils/home-details";
import { largePictures } from "@/features/media/utils/pictures";
import { toVideos } from "@/features/media/utils/videos";
import type { TrendingResult } from "@/lib/tmdb/types/model";

const MIN_VOTES = 50;
const MAX_TRENDING = 10;
const MAX_FEATURED = 5;

export function pickTrendingTitles(results: TrendingResult[]): HomeTitle[] {
  return results
    .filter((result) => result.media_type !== "person")
    .filter((title) => title.vote_count >= MIN_VOTES)
    .slice(0, MAX_TRENDING);
}

export function toFeaturedTitles(
  trending: HomeTitle[],
  detailsByTitle: DetailsByTitle,
): FeaturedTitle[] {
  return trending
    .flatMap((title) => {
      const details = detailsByTitle.get(titleKey(title));

      if (!details || largePictures(details).length === 0) {
        return [];
      }

      const card = toHomeCard(title, details);

      return [
        {
          ...card,
          overview: details.overview || undefined,
          trailer: toVideos(details.videos.results, card.title).find(
            (video) => video.isTrailer,
          ),
        },
      ];
    })
    .slice(0, MAX_FEATURED);
}

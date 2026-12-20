import { createServerFn } from "@tanstack/react-start";

import { MS_PER_SECOND } from "@/config/constants";
import {
  fetchHomeDetails,
  fetchHomeLists,
} from "@/features/home/api/home-source";
import type { HomePage } from "@/features/home/types";
import {
  toComingSoon,
  toInCinemas,
  toNewTrailers,
} from "@/features/home/utils/cinema-movies";
import { toFeaturedTitles } from "@/features/home/utils/featured-titles";
import { titleKey, toHomeCard } from "@/features/home/utils/home-details";
import { pickTvWorthStarting } from "@/features/home/utils/tv-worth-starting";
import { pickTrendingTitles } from "@/features/media/utils/trending-titles";
import { toPersonCard } from "@/features/people/utils/cards";
import { wellKnownPeople } from "@/features/people/utils/trending-people";
import { markIncompleteResponse } from "@/lib/http/incomplete-response";
import { noInputMiddleware } from "@/lib/http/no-input-middleware";

const PAGE_TIMEOUT_SECONDS = 8;
const MAX_PEOPLE = 10;

export const getHomePage = createServerFn()
  .middleware([noInputMiddleware])
  .handler(async (): Promise<HomePage> => {
    const now = new Date();
    const signal = AbortSignal.timeout(PAGE_TIMEOUT_SECONDS * MS_PER_SECOND);
    const lists = await fetchHomeLists(now, signal);

    const trending = pickTrendingTitles(lists.trending);
    const tvShows = pickTvWorthStarting(lists.bestRatedTv, trending, now);
    const details = await fetchHomeDetails(
      [
        ...trending,
        ...lists.upcoming.map(({ id }) => ({
          media_type: "movie" as const,
          id,
        })),
        ...tvShows,
      ],
      signal,
    );
    const featured = toFeaturedTitles(trending, details.data);

    if (featured.length === 0) {
      throw new Error("No main title for the home page");
    }

    if (!lists.isComplete || !details.isComplete) {
      markIncompleteResponse();
    }

    return {
      featured,
      trending: trending.map((title) =>
        toHomeCard(title, details.data.get(titleKey(title))),
      ),
      inCinemas: toInCinemas(lists.nowPlaying, trending, now),
      newTrailers: toNewTrailers(lists.upcoming, details.data),
      comingSoon: toComingSoon(lists.upcoming, now),
      tvWorthStarting: tvShows.map((show) =>
        toHomeCard(show, details.data.get(titleKey(show))),
      ),
      people: wellKnownPeople(lists.people)
        .slice(0, MAX_PEOPLE)
        .map(toPersonCard),
    };
  });

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { FIRST_PAGE } from "@/config/constants";
import { fetchTrendingTitles } from "@/features/media/api/trending";
import { toSuggestions } from "@/features/media/utils/suggestions";
import { toPersonPage } from "@/features/people/utils/person-page";
import { toTrendingPeoplePage } from "@/features/people/utils/trending-people";
import type { TMDBListResponse } from "@/lib/tmdb/types/api";
import type { Person, PersonDetails } from "@/lib/tmdb/types/model";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch } from "@/lib/tmdb/utils/tmdb-fetch";

const TRENDING_SOURCE_PAGE_COUNT = 5;
const TRENDING_SOURCE_PAGES = Array.from(
  { length: TRENDING_SOURCE_PAGE_COUNT },
  (_, index) => index + FIRST_PAGE,
);

export const getTrendingPeople = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(async ({ data }) => {
    const lists = await Promise.all(
      TRENDING_SOURCE_PAGES.map((page) =>
        tmdbFetch<TMDBListResponse<Person>>("/3/trending/person/day", {
          params: { page },
        }),
      ),
    );

    return toTrendingPeoplePage(
      lists.flatMap((list) => list.results),
      data.page,
    );
  });

export const getPersonDetails = createServerFn()
  .validator(z.strictObject({ personId: TMDBIdSchema }))
  .handler(async ({ data }) => {
    const details = await tmdbFetch<PersonDetails>(
      `/3/person/${data.personId}`,
      { params: { append_to_response: "combined_credits,images" } },
    );

    const page = toPersonPage(details, new Date());

    if (page.filmography.length > 0) {
      return page;
    }

    return {
      ...page,
      suggestions: await toSuggestions([], undefined, fetchTrendingTitles),
    };
  });

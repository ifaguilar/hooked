import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { toPersonCard } from "@/features/people/utils/cards";
import { toPersonPage } from "@/features/people/utils/person-page";
import type { PersonDetails } from "@/lib/tmdb/types/model";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch, tmdbFetchList } from "@/lib/tmdb/utils/tmdb-fetch";

export const getPopularPeople = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList("/3/person/popular", {
      ...data,
      toItem: toPersonCard,
    });
  });

export const getPersonDetails = createServerFn()
  .validator(z.strictObject({ personId: TMDBIdSchema }))
  .handler(async ({ data }) => {
    const details = await tmdbFetch<PersonDetails>(
      `/3/person/${data.personId}`,
      { params: { append_to_response: "combined_credits" } },
    );

    return toPersonPage(details, new Date());
  });

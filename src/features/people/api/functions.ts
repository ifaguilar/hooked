import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { toPersonPage } from "@/features/people/utils/person-page";
import type { Person, PersonDetails } from "@/lib/tmdb/types/model";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch, tmdbFetchList } from "@/lib/tmdb/utils/tmdb-fetch";

export const getPopularPeople = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetchList<Person>("/3/person/popular", data);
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

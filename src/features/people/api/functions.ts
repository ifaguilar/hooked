/// <reference lib="esnext.temporal" />
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { toPersonPage } from "@/features/people/utils/person-page";
import type { TMDBListResponse } from "@/lib/tmdb/types/api";
import type { Person, PersonDetails } from "@/lib/tmdb/types/model";
import { TMDBIdSchema, TMDBListInputSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch } from "@/lib/tmdb/utils/tmdb-fetch";

export const getPopularPeople = createServerFn()
  .validator(TMDBListInputSchema)
  .handler(({ data }) => {
    return tmdbFetch<TMDBListResponse<Person>>("/3/person/popular", {
      params: data,
    });
  });

export const getPersonDetails = createServerFn()
  .validator(z.strictObject({ personId: TMDBIdSchema }))
  .handler(async ({ data }) => {
    const details = await tmdbFetch<PersonDetails>(
      `/3/person/${data.personId}`,
      { params: { append_to_response: "combined_credits" } },
    );

    return toPersonPage(details, Temporal.Now.plainDateISO("UTC"));
  });

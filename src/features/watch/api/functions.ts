import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { COUNTRY_CODE } from "@/features/watch/utils/country";
import { toServiceGroups } from "@/features/watch/utils/service-groups";
import type { WatchServicesResponse } from "@/lib/tmdb/types/model";
import { TMDBIdSchema } from "@/lib/tmdb/utils/schemas";
import { tmdbFetch } from "@/lib/tmdb/utils/tmdb-fetch";

export const getServices = createServerFn()
  .validator(
    z.strictObject({
      type: z.enum(["movie", "tv"]),
      id: TMDBIdSchema,
      country: z.string().regex(COUNTRY_CODE),
    }),
  )
  .handler(async ({ data: { type, id, country } }) => {
    const { results } = await tmdbFetch<WatchServicesResponse>(
      `/3/${type}/${id}/watch/providers`,
    );

    return toServiceGroups(results[country]);
  });

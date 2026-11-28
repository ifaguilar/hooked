import { z } from "zod";

import { MAX_PAGES } from "@/config/constants";

// Server function inputs: strict, so a payload with extra or invalid fields is
// rejected instead of becoming a new cache key and a TMDB call. Zod stays on
// the server; the browser validates URLs with route-params.ts.
export const TMDBIdSchema = z.int().positive();

export const TMDBListInputSchema = z.strictObject({
  page: z.int().positive().max(MAX_PAGES),
});

import { z } from "zod";

import { FIRST_PAGE, MAX_PAGES } from "@/config/constants";

const TMDBPageSchema = z.int().positive().max(MAX_PAGES);

export const TMDBIdSchema = z.int().positive();

// Route search params: anything invalid falls back to the first page.
export const TMDBListParamsSchema = z.object({
  page: TMDBPageSchema.catch(FIRST_PAGE).default(FIRST_PAGE),
});

// Server function input: strict, so a payload with extra or invalid fields is
// rejected instead of becoming a new cache key and a TMDB call.
export const TMDBListInputSchema = z.strictObject({
  page: TMDBPageSchema,
});

export const TMDBIdParamSchema = z
  .string()
  .regex(/^[1-9]\d{0,9}$/)
  .transform(Number)
  .pipe(TMDBIdSchema);

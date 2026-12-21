import { z } from "zod";

import { MAX_PAGES } from "@/config/constants";

export const TMDBIdSchema = z.int().positive();

export const TMDBListInputSchema = z.strictObject({
  page: z.int().positive().max(MAX_PAGES),
});

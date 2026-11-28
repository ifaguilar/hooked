import { notFound } from "@tanstack/react-router";

import { TMDBIdParamSchema } from "@/lib/tmdb/utils/schemas";

export function parseTMDBIdParam(value: string): number {
  const result = TMDBIdParamSchema.safeParse(value);

  if (!result.success) throw notFound();

  return result.data;
}

import { notFound } from "@tanstack/react-router";

import { FIRST_PAGE, MAX_PAGES } from "@/config/constants";
import type { TMDBListParams } from "@/lib/tmdb/types/api";

const TMDB_ID_PATTERN = /^[1-9]\d{0,9}$/;

/** List search params: anything other than a page from 1 to 500 is page 1. */
export function validateListSearch(
  search: Record<string, unknown>,
): TMDBListParams {
  const { page } = search;

  const isValidPage =
    typeof page === "number" &&
    Number.isInteger(page) &&
    page >= FIRST_PAGE &&
    page <= MAX_PAGES;

  return { page: isValidPage ? page : FIRST_PAGE };
}

/** A movie, TV show or person id: a positive integer, or a 404. */
export function parseTMDBIdParam(value: string): number {
  if (!TMDB_ID_PATTERN.test(value)) {
    throw notFound();
  }

  return Number(value);
}

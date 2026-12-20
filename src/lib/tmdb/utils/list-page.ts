import { notFound } from "@tanstack/react-router";

import { FIRST_PAGE } from "@/config/constants";

export function assertPageExists(page: number, totalPages: number) {
  if (page > Math.max(FIRST_PAGE, totalPages)) {
    throw notFound();
  }
}

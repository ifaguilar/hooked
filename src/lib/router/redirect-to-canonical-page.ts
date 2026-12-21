import { redirect } from "@tanstack/react-router";
import type { ParsedLocation } from "@tanstack/react-router";

import { HTTP_MOVED_PERMANENTLY } from "@/lib/http/status";

export function redirectToCanonicalPage(
  location: ParsedLocation,
  page: number,
) {
  const canonicalSearch = `?page=${page}`;

  if (location.searchStr === canonicalSearch) {
    return;
  }

  throw redirect({
    href: `${location.pathname}${canonicalSearch}`,
    statusCode: HTTP_MOVED_PERMANENTLY,
  });
}

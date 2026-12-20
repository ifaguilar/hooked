import { redirect } from "@tanstack/react-router";
import type { ParsedLocation } from "@tanstack/react-router";

import { HTTP_MOVED_PERMANENTLY } from "@/lib/http/status";

/**
 * List pages have one URL per page: `?page=N` and nothing else. Any other query
 * string redirects there, so random params can't create new cache entries on
 * any CDN.
 */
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

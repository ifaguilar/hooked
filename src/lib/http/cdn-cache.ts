import {
  DAYS_PER_WEEK,
  HOURS_PER_DAY,
  MINUTES_PER_HOUR,
  SECONDS_PER_MINUTE,
} from "@/config/constants";

const HOUR_SECONDS = MINUTES_PER_HOUR * SECONDS_PER_MINUTE;
const DAY_SECONDS = HOURS_PER_DAY * HOUR_SECONDS;
const INCOMPLETE_MINUTES = 5;
const WEEK_SECONDS = DAYS_PER_WEEK * DAY_SECONDS;

export type CdnCachePolicy = {
  maxAge: number;
  staleWhileRevalidate: number;
};

// TMDB data changes about once a day, so a page or a data response is rendered
// at most once a day per URL; visitors and bots get the cached copy.
export const DAILY_CACHE: CdnCachePolicy = {
  maxAge: DAY_SECONDS,
  staleWhileRevalidate: WEEK_SECONDS,
};

export const INCOMPLETE_CACHE: CdnCachePolicy = {
  maxAge: INCOMPLETE_MINUTES * SECONDS_PER_MINUTE,
  staleWhileRevalidate: 0,
};

export const NOT_FOUND_CACHE: CdnCachePolicy = {
  maxAge: HOUR_SECONDS,
  staleWhileRevalidate: DAY_SECONDS,
};

/**
 * Browsers always revalidate; shared caches keep the response. `CDN-Cache-Control`
 * is the standard header most CDNs read. Netlify's own header adds `durable`,
 * which shares one cached copy across all edge nodes; other hosts ignore it.
 *
 * `varyQuery` lists the only query params that make a different cache entry,
 * so random extra params can't bypass the cache on Netlify.
 */
export function cdnCacheHeaders(
  { maxAge, staleWhileRevalidate }: CdnCachePolicy,
  varyQuery: string,
): Record<string, string> {
  const directives = `public, max-age=${maxAge}, stale-while-revalidate=${staleWhileRevalidate}`;

  return {
    "Cache-Control": "public, max-age=0, must-revalidate",
    "CDN-Cache-Control": directives,
    "Netlify-CDN-Cache-Control": directives.replace(
      "public",
      "public, durable",
    ),
    "Netlify-Vary": `query=${varyQuery}`,
  };
}

import {
  createCsrfMiddleware,
  createMiddleware,
  createStart,
} from "@tanstack/react-start";
import { getRequest, setResponseHeaders } from "@tanstack/react-start/server";

import {
  cdnCacheHeaders,
  DAILY_CACHE,
  NOT_FOUND_CACHE,
} from "@/lib/http/cdn-cache";
import type { CdnCachePolicy } from "@/lib/http/cdn-cache";

const HTTP_OK = 200;
const HTTP_MOVED_PERMANENTLY = 301;
const HTTP_TEMPORARY_REDIRECT = 307;
const HTTP_NOT_FOUND = 404;

// Pages: cache renders, canonical-URL redirects (they depend only on the URL)
// and 404s. Errors are never cached.
const PAGE_CACHE_BY_STATUS: Partial<Record<number, CdnCachePolicy>> = {
  [HTTP_OK]: DAILY_CACHE,
  [HTTP_MOVED_PERMANENTLY]: DAILY_CACHE,
  [HTTP_TEMPORARY_REDIRECT]: DAILY_CACHE,
  [HTTP_NOT_FOUND]: NOT_FOUND_CACHE,
};

// Start adds this by default only when there is no start.ts.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

const pageCacheMiddleware = createMiddleware({ type: "request" }).server(
  async ({ next, handlerType }) => {
    const result = await next();

    if (handlerType !== "router") {
      return result;
    }

    const policy = PAGE_CACHE_BY_STATUS[result.response.status];

    if (policy) {
      for (const [name, value] of Object.entries(
        cdnCacheHeaders(policy, "page"),
      )) {
        result.response.headers.set(name, value);
      }
    }

    return result;
  },
);

// Start defines TSS_SERVER_FN_BASE at build time and routes by the same check.
function isServerFnRequest(): boolean {
  const base = process.env.TSS_SERVER_FN_BASE;

  return !!base && new URL(getRequest().url).pathname.startsWith(base);
}

// Every server function is a public TMDB read. Headers are set only after the
// handler succeeds, so a failed TMDB call or a rejected payload is never cached.
const dataCacheMiddleware = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const result = await next();

    // Loaders call server functions in-process while a page renders. Headers set
    // here would land on the page and win over the page middleware's, so
    // `Netlify-Vary: query=payload` made every `?page=` share one cache entry.
    if (isServerFnRequest()) {
      setResponseHeaders(new Headers(cdnCacheHeaders(DAILY_CACHE, "payload")));
    }

    return result;
  },
);

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, pageCacheMiddleware],
  functionMiddleware: [dataCacheMiddleware],
}));

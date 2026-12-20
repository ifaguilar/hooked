import {
  createCsrfMiddleware,
  createMiddleware,
  createStart,
} from "@tanstack/react-start";
import { setResponseHeaders } from "@tanstack/react-start/server";

import {
  cdnCacheHeaders,
  DAILY_CACHE,
  INCOMPLETE_CACHE,
  NOT_FOUND_CACHE,
} from "@/lib/http/cdn-cache";
import { isIncompleteResponse } from "@/lib/http/incomplete-response";
import { isServerFnRequest } from "@/lib/http/server-fn-request";
import { HTTP_MOVED_PERMANENTLY } from "@/lib/http/status";

const HTTP_OK = 200;
const HTTP_TEMPORARY_REDIRECT = 307;
const HTTP_NOT_FOUND = 404;

// Pages: cache renders, canonical-URL redirects (they depend only on the URL)
// and 404s. Errors are never cached.
const PAGE_HEADERS_BY_STATUS: Partial<Record<number, Record<string, string>>> =
  {
    [HTTP_OK]: cdnCacheHeaders(DAILY_CACHE, "page"),
    // Netlify keys list pages on `page` alone, so a stored 301 from
    // `?page=2&x=1` would answer `?page=2` too: a redirect to itself. Other
    // CDNs key on the full URL and can keep it.
    [HTTP_MOVED_PERMANENTLY]: {
      ...cdnCacheHeaders(DAILY_CACHE, "page"),
      "Netlify-CDN-Cache-Control": "no-store",
    },
    [HTTP_TEMPORARY_REDIRECT]: cdnCacheHeaders(DAILY_CACHE, "page"),
    [HTTP_NOT_FOUND]: cdnCacheHeaders(NOT_FOUND_CACHE, "page"),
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

    const { status } = result.response;
    const headers =
      status === HTTP_OK && isIncompleteResponse()
        ? cdnCacheHeaders(INCOMPLETE_CACHE, "page")
        : PAGE_HEADERS_BY_STATUS[status];

    for (const [name, value] of Object.entries(headers ?? {})) {
      result.response.headers.set(name, value);
    }

    return result;
  },
);

// Every server function is a public TMDB read. Headers are set only after the
// handler succeeds, so a failed TMDB call or a rejected payload is never cached.
const dataCacheMiddleware = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const result = await next();

    // Loaders call server functions in-process while a page renders. Headers set
    // here would land on the page and win over the page middleware's, so
    // `Netlify-Vary: query=payload` made every `?page=` share one cache entry.
    if (isServerFnRequest()) {
      const policy = isIncompleteResponse() ? INCOMPLETE_CACHE : DAILY_CACHE;

      setResponseHeaders(new Headers(cdnCacheHeaders(policy, "payload")));
    }

    return result;
  },
);

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware, pageCacheMiddleware],
  functionMiddleware: [dataCacheMiddleware],
}));

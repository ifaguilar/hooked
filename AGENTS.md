# Hooked

A site for browsing popular, trending and top-rated movies, TV shows and people, with data from [TMDB](https://www.themoviedb.org/). Detail pages for each title and person, and search. Dark only.

## Principles

- **TMDB stays server-side:** TMDB is called only from server functions; the API token never reaches the browser.
- **Validate on the server:** env vars and server function inputs are parsed with Zod (strict inputs, so junk payloads can't become new cache keys or TMDB calls). Zod stays off the client; the browser checks URL params with `lib/tmdb/utils/route-params.ts`.
- **Fast and cacheable:** SSR with CDN cache headers, and the React Compiler instead of hand-written memoization.
- **Accessible:** jsx-a11y lint rules; Base UI primitives for interactive widgets.
- **Host-agnostic:** Nitro builds for Netlify by default and any other preset; only `netlify/edge-functions/` is Netlify-specific: `guard.ts` (bot filter, rate limit) and `country.ts` (visitor's country; elsewhere the app uses the United States).

## Tech stack

TanStack Start (React 19, TypeScript 7, TanStack Router), TanStack Query, Nitro, Vite 8, Zod 4, Tailwind CSS 4, shadcn/ui on Base UI, oxlint, oxfmt, pnpm, Node 26.

## Commands

```bash
pnpm dev            # dev server on http://localhost:3000
pnpm build
pnpm start          # run the Node build from .output/
pnpm lint           # type-aware, includes type checking
pnpm lint:fix
pnpm format
pnpm format:check
```

Copy `.env.example` to `.env`; `TMDB_API_KEY` is the TMDB v4 read access token.

## Structure

```
src/
  routes/               TanStack file routes (movies/, tv-shows/, people/); routeTree.gen.ts is generated
  features/<name>/      code grouped by feature; api/functions.ts are server functions, api/queries.ts the query options
  components/           shared layout, navigation, router states
    ui/                 shadcn components in the site's own style; edit them directly
  lib/                  tmdb (fetch, schemas, types), tanstack-query, seo, http cache headers, router helpers
  config/               client-env.ts, server-env.ts, constants.ts
  utils/                small shared helpers (cn, format)
netlify/edge-functions/ guard.ts, country.ts
```

## Conventions

- Named constants live in `config/constants.ts` or the module's `constants.ts`; no magic numbers.
- Read app env through `clientEnv` / `serverEnv` in `config/`, not `import.meta.env` or `process.env`. Client vars need the `VITE_` prefix and must be public.
- Query keys come from `lib/tanstack-query/query-keys.ts`.

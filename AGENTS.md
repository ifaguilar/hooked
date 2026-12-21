# Hooked

A site for browsing popular, trending and top-rated movies, TV shows and people, with data from [TMDB](https://www.themoviedb.org/). Detail pages for each title and person, and search. Dark only.

## Principles

- **TMDB stays server-side:** TMDB is called only from server functions; the API token never reaches the browser.
- **Validate on the server:** env vars and server function inputs are parsed with Zod (strict inputs, so junk payloads can't become new cache keys or TMDB calls). Zod stays off the client; the browser checks URL params with `lib/tmdb/utils/route-params.ts`.
- **Fast and cacheable:** SSR with CDN cache headers, and the React Compiler instead of hand-written memoization.
- **Accessible:** jsx-a11y lint rules; Base UI primitives for interactive widgets.
- **Host-agnostic:** Nitro builds for Netlify by default and any other preset; only `netlify/edge-functions/` is Netlify-specific: `guard.ts` (bot filter, rate limit) and `country.ts` (visitor's country; elsewhere the app uses the United States).

## Tech stack

TanStack Start (React 19, TypeScript 7, TanStack Router), TanStack Query, Nitro, Vite 8, Zod 4, Tailwind CSS 4, Base UI, Gabarito (Fontsource), lucide-react, oxlint, oxfmt, pnpm, Node 26.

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
  components/           shared layout (Picture, ScrollRow, SectionHeading, Tabs), navigation, branding (logo, faces), router states (404, error)
    ui/                 button and dialog on Base UI, in the site's own style
  lib/                  tmdb (fetch, schemas, types), tanstack-query, seo, http cache headers, router helpers
  config/               client-env.ts, server-env.ts, constants.ts
  utils/                small shared helpers (cn, format, pick-transition)
netlify/edge-functions/ guard.ts, country.ts
```

## Conventions

- Named constants live in `config/constants.ts` or the module's `constants.ts`; no magic numbers.
- Read app env through `clientEnv` / `serverEnv` in `config/`, not `import.meta.env` or `process.env`. Client vars need the `VITE_` prefix and must be public.
- Query keys come from `lib/tanstack-query/query-keys.ts`.
- Styles live in one stylesheet, `styles.css`: Tailwind classes inline, plus a few shared classes such as `.tab` where Tailwind can't say it once. Dark only, one red (`red-600`) with white text.
- Every change keeps contrast, the focus outline, stronger contrast (`contrast-more:`), Windows contrast themes (`forced-colors:`), reduced motion and double-size text working.
- A section without content is left out; a failed picture shows the grey face, a failed logo the title as text.
- Cards come from `toMovieCard`, `toTvShowCard` (`features/media/utils/cards.ts`) and the people cards, built on the server.
- The growing picture (`lib/router/growing-picture.ts`): a card link has `data-grow="<label unique on the page>"`, its picture `data-grow-picture`, and the next page's main picture `data-grow-target`.

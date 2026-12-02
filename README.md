# Hooked

Browse popular, trending and top-rated movies, TV shows and people, with data from [TMDB](https://www.themoviedb.org/).

Built with TanStack Start (React, TypeScript), TanStack Query, Tailwind CSS and Base UI. TMDB is called only from server functions, so the API token never reaches the browser.

## Getting started

Requires Node 26.13.1 or later and pnpm 12.23.0.

```sh
pnpm install
cp .env.example .env   # then add your TMDB read access token
pnpm dev               # http://localhost:3000
```

| Variable                                         | Where it is used                                   |
| ------------------------------------------------ | -------------------------------------------------- |
| `TMDB_API_BASE_URL`, `TMDB_API_KEY`              | Server only                                        |
| `VITE_TMDB_IMAGE_BASE_URL`, `VITE_PORTFOLIO_URL` | Inlined into the client bundle: public values only |

## Scripts

| Command                             | What it does                                                     |
| ----------------------------------- | ---------------------------------------------------------------- |
| `pnpm dev`                          | Dev server                                                       |
| `pnpm build`                        | Production build (Nitro; picks the host preset on its own)       |
| `pnpm start`                        | Runs the Node build from `.output/`                              |
| `pnpm size`                         | After a build: fails if the client JS is over its gzipped budget |
| `pnpm lint`                         | oxlint, type-aware (also reports TypeScript errors)              |
| `pnpm format` / `pnpm format:check` | oxfmt                                                            |

## Deploying

The server runs on [Nitro](https://nitro.build/), so the same build deploys to any host it supports. On Netlify, Nitro detects the build and writes the server function to `.netlify/v1/functions/` and static files to `dist` (`netlify.toml`). Elsewhere, `pnpm build && pnpm start` runs a Node server, or set a preset (for example `NITRO_PRESET=cloudflare-module`).

`netlify/edge-functions/guard.ts` is Netlify-only: bot filtering and a rate limit.

CI runs `format:check`, `lint` and `build` (then `size`) on every pull request to `main` and `dev`.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

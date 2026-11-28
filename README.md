# Hooked

Browse popular, trending and top-rated movies, TV shows and people, with data from [TMDB](https://www.themoviedb.org/).

Built with TanStack Start (React, TypeScript), TanStack Query, Tailwind CSS and Base UI. TMDB is called only from server functions, so the API token never reaches the browser.

## Getting started

Requires Node 22.12 or later and pnpm.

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

| Command                             | What it does                                        |
| ----------------------------------- | --------------------------------------------------- |
| `pnpm dev`                          | Dev server                                          |
| `pnpm build`                        | Production build                                    |
| `pnpm lint`                         | oxlint, type-aware (also reports TypeScript errors) |
| `pnpm format` / `pnpm format:check` | oxfmt                                               |

CI runs `format:check`, `lint` and `build` on every pull request to `main` and `dev`.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

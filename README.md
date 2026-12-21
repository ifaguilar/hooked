<p align="center">
  <img src="public/favicon.svg" alt="" width="72" height="72">
</p>

<h1 align="center">Hooked</h1>

<p align="center">
  Find your next movie or TV show: what's trending, popular and top rated, with trailers, where to watch in your country, and the people behind them. Data from TMDB.
</p>

<p align="center">
  <a href="https://ifaguilar-hooked.netlify.app"><strong>Visit Hooked</strong></a>
</p>

<img src=".github/readme/home.webp" alt="The top of Hooked's home page: today's featured movie with its trailer button, and the picker of featured titles below it">

## What's on the site

- **Home:** featured titles with their trailers, then Trending today, In cinemas now, New trailers, Coming soon, TV worth starting and Trending people
- **Lists:** movies (popular, in cinemas, top rated, coming soon), TV shows (popular, airing today, this week, top rated) and trending people, page by page
- **Movie and TV show pages:** where to watch in your country, trailers and videos, details, cast, seasons for TV shows, and more like this
- **Person pages:** the biography, the titles they're best known for, photos and the full filmography
- **Search:** titles and people as you type, opened with the search button or Ctrl+K (⌘K on Mac), with today's trending titles before you type
- **Error pages:** "Page not found" and "Something went wrong", each with a way back

## How it's built

- **Server-rendered and cached.** Every page is rendered on the server and kept on Netlify's CDN for a day, then refreshed in the background, so most visits never wait for TMDB. Error pages are never stored.
- **The TMDB token stays on the server.** The browser talks only to the app's own server functions, which call TMDB.
- **Abuse-proofed at the edge.** A Netlify edge function turns away bots, scrapers and headless browsers and limits each IP to 60 requests a minute, before the server renders anything.
- **Where to watch by country.** A second edge function gives the visitor's country, so the services shown are the ones available there.
- **Pictures that carry over.** The poster or picture you tap grows into the page it opens. On title and person pages, pictures further down wait until the main one has loaded.
- **Accessible.** Keyboard and screen reader support, stronger contrast, Windows contrast themes, reduced motion and text at double size are all checked.

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19, TanStack Router) on [Nitro](https://nitro.build), with [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS 4](https://tailwindcss.com), [Base UI](https://base-ui.com), Lucide icons and the Gabarito font
- [Zod](https://zod.dev) for validating everything that comes in
- [Netlify](https://www.netlify.com) hosting and edge functions
- [oxlint and oxfmt](https://oxc.rs) for linting and formatting

## Run it yourself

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

| Command                             | What it does                                               |
| ----------------------------------- | ---------------------------------------------------------- |
| `pnpm dev`                          | Dev server                                                 |
| `pnpm build`                        | Production build (Nitro; picks the host preset on its own) |
| `pnpm preview`                      | Serves the production build locally                        |
| `pnpm start`                        | Runs the Node build from `.output/`                        |
| `pnpm lint` / `pnpm lint:fix`       | oxlint, type-aware (also reports TypeScript errors)        |
| `pnpm format` / `pnpm format:check` | oxfmt                                                      |

## Deploying

The server runs on [Nitro](https://nitro.build/), so the same build deploys to any host it supports. On Netlify, Nitro detects the build and writes the server function to `.netlify/v1/functions/` and static files to `dist` (`netlify.toml`). Elsewhere, `pnpm build && pnpm start` runs a Node server, or set a preset (for example `NITRO_PRESET=cloudflare-module`).

The two edge functions in `netlify/edge-functions/` are Netlify-only: `guard.ts` filters bots and sets a rate limit, and `country.ts` answers `/api/country` with the visitor's country code for "Where to watch". Elsewhere the app uses the United States.

CI runs `format:check`, `lint` and `build` on every pull request to `main` and `dev`.

[AGENTS.md](AGENTS.md) describes the folder structure and the code conventions.

## Credits

Movie, TV and people data and pictures come from [TMDB](https://www.themoviedb.org). Where to watch comes from [JustWatch](https://www.justwatch.com), through TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

[MIT](LICENSE)

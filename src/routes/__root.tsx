import gabaritoLatin from "@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2?url";
import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NavigationProgress } from "@/components/navigation/navigation-progress";
import { RouterNotFound } from "@/components/router-states/router-not-found";
import { clientEnv } from "@/config/client-env";
import { pageHead, SITE_NAME } from "@/lib/seo/page-head";
import { devtoolsConfig } from "@/lib/tanstack-devtools/devtools-config";
import { devtoolsPlugins } from "@/lib/tanstack-devtools/devtools-plugins";

import styles from "@/styles.css?url";

const BROWSER_COLOR = "#130c0c";
const MAIN_ID = "main";

type RouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  head: ({ match }) => {
    // oxlint-disable-next-line eslint/no-underscore-dangle
    const title = match._notFound ? "Page not found" : undefined;

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: BROWSER_COLOR },
        ...pageHead({ title }).meta,
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: styles },
        {
          rel: "preload",
          href: gabaritoLatin,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
        {
          rel: "preconnect",
          href: new URL(clientEnv.VITE_TMDB_IMAGE_BASE_URL).origin,
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/apple-touch-icon.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "96x96",
          href: "/favicon-96x96.png",
        },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "manifest", href: "/manifest.json" },
        { rel: "icon", href: "/favicon.ico" },
      ],
    };
  },
  shellComponent: RootComponent,
  notFoundComponent: RouterNotFound,
});

function RootComponent() {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href={`#${MAIN_ID}`}
          className="fixed top-3 left-3 z-50 -translate-y-[200%] rounded-control bg-foreground px-4.5 py-3 font-bold text-background focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="flex min-h-svh flex-col">
          <Header />
          <NavigationProgress />
          <main
            id={MAIN_ID}
            tabIndex={-1}
            className="flex-1 overflow-x-clip outline-none"
          >
            <Outlet />
          </main>
          <Footer />
        </div>
        <TanStackDevtools config={devtoolsConfig} plugins={devtoolsPlugins} />
        <Scripts />
      </body>
    </html>
  );
}

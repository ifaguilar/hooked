import montserratLatin from "@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2?url";
import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  ScriptOnce,
  Scripts,
} from "@tanstack/react-router";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NavigationProgress } from "@/components/navigation/navigation-progress";
import { RouterNotFound } from "@/components/router-states/router-not-found";
import { clientEnv } from "@/config/client-env";
import { THEME_SCRIPT } from "@/features/theme/utils/theme";
import { pageHead, SITE_NAME } from "@/lib/seo/page-head";
import { devtoolsConfig } from "@/lib/tanstack-devtools/devtools-config";
import { devtoolsPlugins } from "@/lib/tanstack-devtools/devtools-plugins";

import styles from "@/styles.css?url";

// Match --background in styles.css, for the browser UI around the page.
const LIGHT_BACKGROUND = "#ffffff";
const DARK_BACKGROUND = "#0a0a0a";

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
        ...pageHead({ title }).meta,
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: styles },
        // Found early, so text doesn't wait for the stylesheet to request it.
        {
          rel: "preload",
          href: montserratLatin,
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
    <html lang="en" className="system" suppressHydrationWarning>
      <head>
        <ScriptOnce>{THEME_SCRIPT}</ScriptOnce>
        {/* Here, not in head(): head() keeps one tag per name. */}
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content={LIGHT_BACKGROUND}
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content={DARK_BACKGROUND}
        />
        <HeadContent />
      </head>
      <body>
        <div className="flex min-h-svh flex-col">
          <Header />
          <NavigationProgress />
          <main className="flex-1">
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

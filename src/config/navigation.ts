import type { FileRouteTypes } from "@/routeTree.gen";

type ListHref = FileRouteTypes["fullPaths"];

export type ListLink = {
  title: string;
  heading: string;
  href: ListHref;
};

export type NavGroup = {
  title: string;
  basePath: string;
  href: ListHref;
  tabsLabel: string;
  items: readonly ListLink[];
};

export const navGroups: readonly NavGroup[] = [
  {
    title: "Movies",
    basePath: "/movies/",
    href: "/movies/popular",
    tabsLabel: "Movie lists",
    items: [
      {
        title: "Popular",
        heading: "Popular movies",
        href: "/movies/popular",
      },
      {
        title: "In cinemas",
        heading: "Movies in cinemas",
        href: "/movies/now-playing",
      },
      {
        title: "Top rated",
        heading: "Top rated movies",
        href: "/movies/top-rated",
      },
      {
        title: "Coming soon",
        heading: "Movies coming soon",
        href: "/movies/upcoming",
      },
    ],
  },
  {
    title: "TV shows",
    basePath: "/tv-shows/",
    href: "/tv-shows/popular",
    tabsLabel: "TV show lists",
    items: [
      {
        title: "Popular",
        heading: "Popular TV shows",
        href: "/tv-shows/popular",
      },
      {
        title: "Airing today",
        heading: "TV shows airing today",
        href: "/tv-shows/airing-today",
      },
      {
        title: "This week",
        heading: "TV shows this week",
        href: "/tv-shows/on-the-air",
      },
      {
        title: "Top rated",
        heading: "Top rated TV shows",
        href: "/tv-shows/top-rated",
      },
    ],
  },
  {
    title: "People",
    basePath: "/people/",
    href: "/people/trending",
    tabsLabel: "People lists",
    items: [
      {
        title: "Trending",
        heading: "Trending people",
        href: "/people/trending",
      },
    ],
  },
];

export function findList(href: ListHref) {
  for (const group of navGroups) {
    const list = group.items.find((item) => item.href === href);

    if (list) {
      return { group, list };
    }
  }

  throw new Error(`No list at ${href}`);
}

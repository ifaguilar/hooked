import { Film, Tv, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { FileRouteTypes } from "@/routeTree.gen";

export type NavLink = {
  title: string;
  href: FileRouteTypes["fullPaths"];
};

export type NavItem = {
  title: string;
  href?: FileRouteTypes["fullPaths"];
  items?: NavLink[];
  icon?: LucideIcon;
};

export const navItems: readonly NavItem[] = [
  {
    title: "Movies",
    icon: Film,
    items: [
      { title: "Popular", href: "/movies/popular" },
      { title: "Now Playing", href: "/movies/now-playing" },
      { title: "Upcoming", href: "/movies/upcoming" },
      { title: "Top Rated", href: "/movies/top-rated" },
    ],
  },
  {
    title: "TV Shows",
    icon: Tv,
    items: [
      { title: "Popular", href: "/tv-shows/popular" },
      { title: "Airing Today", href: "/tv-shows/airing-today" },
      { title: "On The Air", href: "/tv-shows/on-the-air" },
      { title: "Top Rated", href: "/tv-shows/top-rated" },
    ],
  },
  {
    title: "People",
    icon: Users,
    items: [{ title: "Popular", href: "/people/popular" }],
  },
];

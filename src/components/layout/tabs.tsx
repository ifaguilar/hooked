import { Link } from "@tanstack/react-router";

import type { ListLink } from "@/config/navigation";

type TabsProps = {
  label: string;
  items: readonly ListLink[];
};

const activeOptions = { exact: true, includeSearch: false };

export function Tabs({ label, items }: TabsProps) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          activeOptions={activeOptions}
          className="flex min-h-12 items-center rounded-control bg-card px-3 font-bold transition-colors hover:bg-secondary aria-[current=page]:bg-foreground aria-[current=page]:text-background contrast-more:inset-ring-2 contrast-more:inset-ring-white/75 md:px-5 forced-colors:border forced-colors:aria-[current=page]:outline-3 forced-colors:aria-[current=page]:-outline-offset-3 forced-colors:aria-[current=page]:outline-[Highlight]"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

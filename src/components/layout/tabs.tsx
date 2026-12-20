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
          className="tab"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

import { Link, useLocation } from "@tanstack/react-router";

import { navGroups } from "@/config/navigation";

export function DesktopNavigation() {
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <nav aria-label="Main" className="hidden gap-1 md:flex">
      {navGroups.map((group) => (
        <Link
          key={group.href}
          to={group.href}
          aria-current={
            pathname.startsWith(group.basePath) ? "true" : undefined
          }
          className="nav-link rounded-control px-3.5 py-2.5 font-semibold transition-colors hover:bg-white/14"
        >
          {group.title}
        </Link>
      ))}
    </nav>
  );
}

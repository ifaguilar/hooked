import { Dialog } from "@base-ui/react/dialog";
import { Link, useLocation } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";

import { HookedLogo } from "@/components/branding/hooked-logo";
import { Button } from "@/components/ui/button";
import { navGroups } from "@/config/navigation";

type MobileNavigationProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSearch: () => void;
};

const activeOptions = { exact: true, includeSearch: false };

export function MobileNavigation({
  open,
  onOpenChange,
  onSearch,
}: MobileNavigationProps) {
  const pathname = useLocation({ select: (location) => location.pathname });

  function close() {
    onOpenChange(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger
        render={
          <Button
            variant="quiet"
            size="icon"
            aria-label="Open menu"
            className="md:hidden"
          />
        }
      >
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            d="M4 8h16M4 16h16"
          />
        </svg>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          data-menu
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-background transition-opacity duration-250 data-ending-style:opacity-0 data-starting-style:opacity-0"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="wrap flex h-(--header-height) items-center justify-between">
            <Link
              to="/"
              aria-label="Hooked home"
              onClick={close}
              className="rounded-[10px]"
            >
              <HookedLogo className="h-[34px] w-auto" />
            </Link>
            <div className="flex gap-[8px]">
              <Button
                variant="quiet"
                size="icon"
                aria-label="Search"
                onClick={onSearch}
              >
                <SearchIcon />
              </Button>
              <Dialog.Close
                render={
                  <Button variant="quiet" size="icon" aria-label="Close menu" />
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden className="menu-cross">
                  <path
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    d="M4 8h16"
                  />
                  <path
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    d="M4 16h16"
                  />
                </svg>
              </Dialog.Close>
            </div>
          </div>
          <nav aria-label="Menu" className="wrap grid gap-7.5 pt-7 pb-12">
            {navGroups.map((group) => (
              <div key={group.href} className="menu-group">
                <Link
                  to={group.href}
                  onClick={close}
                  aria-current={
                    pathname.startsWith(group.basePath) ? "true" : undefined
                  }
                  className="inline-block rounded-control text-[clamp(3rem,16vw,5rem)] leading-none font-black tracking-[-0.035em]"
                >
                  {group.title}
                </Link>
                <ul className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(max(9.5rem,40%),1fr))]">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        onClick={close}
                        activeOptions={activeOptions}
                        className="nav-link flex min-h-11.5 items-center rounded-control text-[1.1875rem] font-semibold"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

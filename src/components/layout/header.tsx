import { Link } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { HookedLogo } from "@/components/branding/hooked-logo";
import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { Button } from "@/components/ui/button";
import {
  SearchDialog,
  searchHandle,
  SearchTrigger,
} from "@/features/search/components/search-dialog";

const SOLID_AFTER_PX = 24;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function update() {
      setIsScrolled(window.scrollY > SOLID_AFTER_PX);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      if (
        event.key.toLowerCase() !== "k" ||
        !(event.ctrlKey || event.metaKey) ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }

      event.preventDefault();

      if (
        searchHandle.isOpen ||
        document.querySelector('[role="dialog"]:not([data-menu])')
      ) {
        return;
      }

      setIsMenuOpen(false);
      searchHandle.open(null);
    }

    window.addEventListener("keydown", openSearch);

    return () => window.removeEventListener("keydown", openSearch);
  }, []);

  return (
    <header
      data-scrolled={isScrolled || undefined}
      className="site-header sticky inset-x-0 top-0 z-20 transition-colors duration-300 data-scrolled:bg-background"
    >
      <div className="wrap flex h-(--header-height) items-center gap-10">
        <Link to="/" aria-label="Hooked home" className="rounded-[10px]">
          <HookedLogo className="h-[34px] w-auto md:h-[38px]" />
        </Link>
        <DesktopNavigation />
        <div className="ml-auto flex gap-[8px]">
          <SearchTrigger
            render={
              <Button
                variant="quiet"
                size="icon"
                aria-label="Search"
                aria-keyshortcuts="Control+K Meta+K"
              />
            }
          >
            <SearchIcon />
          </SearchTrigger>
          <MobileNavigation
            open={isMenuOpen}
            onOpenChange={setIsMenuOpen}
            onSearch={() => {
              setIsMenuOpen(false);
              searchHandle.open(null);
            }}
          />
          <SearchDialog />
        </div>
      </div>
    </header>
  );
}

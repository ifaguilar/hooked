import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { HookedLogo } from "@/components/branding/hooked-logo";
import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { SearchDialog } from "@/features/search/components/search-dialog";

const SOLID_AFTER_PX = 24;

type HeaderDialog = "menu" | "search";

export function Header() {
  const [dialog, setDialog] = useState<HeaderDialog>();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function update() {
      setIsScrolled(window.scrollY > SOLID_AFTER_PX);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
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
          <SearchDialog
            open={dialog === "search"}
            onOpenChange={(open) => setDialog(open ? "search" : undefined)}
          />
          <MobileNavigation
            open={dialog === "menu"}
            onOpenChange={(open) => setDialog(open ? "menu" : undefined)}
            onSearch={() => setDialog("search")}
          />
        </div>
      </div>
    </header>
  );
}

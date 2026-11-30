import type { ComponentProps } from "react";

import { BrandLogo } from "@/components/branding/brand-logo";
import { clientEnv } from "@/config/client-env";

export function Footer(props: ComponentProps<"footer">) {
  return (
    <footer
      {...props}
      className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 py-24"
    >
      <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
        Built by
      </span>
      <a
        href={clientEnv.VITE_PORTFOLIO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Isaac Aguilar (opens in a new tab)"
        className="rounded-lg transition-transform duration-300 hover:scale-110 active:scale-95"
      >
        <BrandLogo className="h-8 w-auto text-foreground" />
      </a>
    </footer>
  );
}

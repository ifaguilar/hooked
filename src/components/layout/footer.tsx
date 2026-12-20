import { Popover } from "@base-ui/react/popover";

import { BrandLogo } from "@/components/branding/brand-logo";
import { HookedLogo } from "@/components/branding/hooked-logo";
import { clientEnv } from "@/config/client-env";

const CREDITS_OFFSET_PX = 14;

const MAKER_LINK_CLASS =
  "mt-2 flex h-7 items-center rounded-lg transition-transform duration-300 hover:scale-105";

export function Footer() {
  return (
    <footer className="mt-[clamp(88px,11vw,160px)] border-t py-11 text-muted-foreground">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-9">
        <div>
          <HookedLogo className="h-[34px] w-auto text-foreground md:h-[38px]" />
          <p className="mt-4 max-w-[44ch] text-pretty">
            A personal project for discovering movies and TV shows, with data
            from TMDB.{" "}
            <Popover.Root>
              <Popover.Trigger className="text-link rounded-sm font-semibold text-foreground">
                Credits
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner
                  side="top"
                  align="start"
                  sideOffset={CREDITS_OFFSET_PX}
                  collisionPadding={CREDITS_OFFSET_PX}
                  className="z-30"
                >
                  <Popover.Popup className="w-90 max-w-(--available-width) rounded-art bg-secondary px-5.5 py-5 transition-[opacity,translate] duration-300 data-ending-style:translate-y-2 data-ending-style:opacity-0 data-starting-style:translate-y-2 data-starting-style:opacity-0 forced-colors:border">
                    <Popover.Title className="sr-only">Credits</Popover.Title>
                    <Popover.Description>
                      Titles, images and ratings come from TMDB. This product
                      uses the TMDB API but is not endorsed or certified by
                      TMDB.
                    </Popover.Description>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-5 text-[0.9375rem] md:flex md:w-auto md:gap-12">
          <div>
            <p>Built by</p>
            <a
              href={clientEnv.VITE_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Isaac Aguilar (opens in a new tab)"
              className={MAKER_LINK_CLASS}
            >
              <BrandLogo className="h-[21px] w-auto text-foreground" />
            </a>
          </div>
          <div>
            <p>Powered by</p>
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TMDB (opens in a new tab)"
              className={MAKER_LINK_CLASS}
            >
              <img
                src="/tmdb-logo.svg"
                alt=""
                width={92}
                height={12}
                className="h-[12px] w-auto forced-color-adjust-none"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

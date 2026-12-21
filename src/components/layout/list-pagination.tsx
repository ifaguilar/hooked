import { Link } from "@tanstack/react-router";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { ReactNode } from "react";

import { FIRST_PAGE } from "@/config/constants";
import type { FileRouteTypes } from "@/routeTree.gen";
import { cn } from "@/utils/cn";

type ListRoute = FileRouteTypes["fullPaths"];

type ListPaginationProps = {
  currentPage: number;
  totalPages: number;
  from: ListRoute;
};

const ALL_PAGES_LIMIT = 5;
const EDGE_RUN = 3;

function visiblePages(
  current: number,
  total: number,
  siblings: number,
): Set<number> {
  const all = Array.from({ length: total }, (_, index) => index + FIRST_PAGE);

  if (total <= ALL_PAGES_LIMIT) {
    return new Set(all);
  }

  const isNearStart = current < EDGE_RUN;
  const isNearEnd = current > total - EDGE_RUN + 1;
  const shown = all.filter(
    (page) =>
      page === FIRST_PAGE ||
      page === total ||
      Math.abs(page - current) <= siblings ||
      (isNearStart && page <= EDGE_RUN) ||
      (isNearEnd && page > total - EDGE_RUN),
  );

  return new Set(shown);
}

function fillSingleGaps(pages: Set<number>): Set<number> {
  const filled = [...pages].flatMap((page) => {
    const next = page + 1;

    return !pages.has(next) && pages.has(next + 1) ? [page, next] : [page];
  });

  return new Set(filled);
}

function hasGapBefore(page: number, shown: Set<number>): boolean {
  return shown.has(page) && page > FIRST_PAGE && !shown.has(page - 1);
}

type PageEntry = {
  page: number;
  onPhone: boolean;
  onDesktop: boolean;
  gapOnPhone: boolean;
  gapOnDesktop: boolean;
};

function pageEntries(current: number, total: number): PageEntry[] {
  const phone = visiblePages(current, total, 0);
  const desktop = fillSingleGaps(visiblePages(current, total, 1));
  const pages = [...new Set([...phone, ...desktop])].toSorted((a, b) => a - b);

  return pages.map((page) => ({
    page,
    onPhone: phone.has(page),
    onDesktop: desktop.has(page),
    gapOnPhone: hasGapBefore(page, phone),
    gapOnDesktop: hasGapBefore(page, desktop),
  }));
}

function visibility(onPhone: boolean, onDesktop: boolean) {
  return cn(!onPhone && "max-md:hidden", !onDesktop && "md:hidden");
}

type PageLinkProps = {
  from: ListRoute;
  page: number;
  label: string;
  isCurrent?: boolean;
  children: ReactNode;
};

function PageLink({ from, page, label, isCurrent, children }: PageLinkProps) {
  return (
    <Link
      from={from}
      to="."
      search={{ page }}
      aria-label={label}
      aria-current={isCurrent ? "page" : undefined}
      className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-control bg-card px-2 font-bold tabular-nums transition-colors hover:bg-secondary aria-[current=page]:bg-foreground aria-[current=page]:text-background contrast-more:inset-ring-2 contrast-more:inset-ring-white/75 md:h-12 md:min-w-12 md:px-3 forced-colors:border forced-colors:aria-[current=page]:outline-3 forced-colors:aria-[current=page]:-outline-offset-3 forced-colors:aria-[current=page]:outline-[Highlight]"
    >
      {children}
    </Link>
  );
}

type PageStepProps = {
  from: ListRoute;
  page: number;
  label: string;
  isAvailable: boolean;
  children: ReactNode;
};

function PageStep({ from, page, label, isAvailable, children }: PageStepProps) {
  if (isAvailable) {
    return (
      <PageLink from={from} page={page} label={label}>
        {children}
      </PageLink>
    );
  }

  return (
    <span
      aria-hidden
      className="flex h-11 min-w-11 items-center justify-center gap-2 px-2 font-bold text-muted-foreground opacity-60 contrast-more:opacity-100 md:h-12 md:px-3"
    >
      {children}
    </span>
  );
}

export function ListPagination({
  currentPage,
  totalPages,
  from,
}: ListPaginationProps) {
  if (totalPages <= FIRST_PAGE) {
    return null;
  }

  return (
    <nav
      aria-label="Pages"
      className="mt-3 flex flex-wrap items-center justify-center gap-1.5 md:mt-9 md:gap-3"
    >
      <PageStep
        from={from}
        page={currentPage - 1}
        label="Previous page"
        isAvailable={currentPage > FIRST_PAGE}
      >
        <ChevronLeftIcon aria-hidden className="size-5" />
        <span className="max-md:hidden">Previous</span>
      </PageStep>
      <ol className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2">
        {pageEntries(currentPage, totalPages).map((entry) => (
          <li
            key={entry.page}
            className={cn(
              "flex items-center gap-1.5 md:gap-2",
              visibility(entry.onPhone, entry.onDesktop),
            )}
          >
            {entry.gapOnPhone || entry.gapOnDesktop ? (
              <span
                aria-hidden
                className={cn(
                  "px-1 text-muted-foreground",
                  visibility(entry.gapOnPhone, entry.gapOnDesktop),
                )}
              >
                …
              </span>
            ) : null}
            <PageLink
              from={from}
              page={entry.page}
              label={`Page ${entry.page}`}
              isCurrent={entry.page === currentPage}
            >
              {entry.page}
            </PageLink>
          </li>
        ))}
      </ol>
      <PageStep
        from={from}
        page={currentPage + 1}
        label="Next page"
        isAvailable={currentPage < totalPages}
      >
        <span className="max-md:hidden">Next</span>
        <ChevronRightIcon aria-hidden className="size-5" />
      </PageStep>
    </nav>
  );
}

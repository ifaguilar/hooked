import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { FIRST_PAGE, MAX_PAGES } from "@/config/constants";
import type { FileRouteTypes } from "@/routeTree.gen";
import { cn } from "@/utils/cn";

type ListPaginationProps = {
  currentPage: number;
  totalPages: number;
  from: FileRouteTypes["fullPaths"];
};

type PaginationEntry =
  | { kind: "page"; page: number }
  | { kind: "ellipsis"; side: "start" | "end" };

// Up to this many pages show without an ellipsis.
const ALL_PAGES_LIMIT = 7;
// Pages shown in a row next to the first or last page.
const EDGE_RUN = 5;
// Pages shown on each side of the current one in the middle.
const SIBLINGS = 1;

function pageRange(start: number, end: number): PaginationEntry[] {
  return Array.from({ length: end - start + 1 }, (_, offset) => ({
    kind: "page",
    page: start + offset,
  }));
}

function getPaginationItems(
  currentPage: number,
  maxPages: number,
): PaginationEntry[] {
  if (maxPages <= ALL_PAGES_LIMIT) {
    return pageRange(FIRST_PAGE, maxPages);
  }

  const first: PaginationEntry = { kind: "page", page: FIRST_PAGE };
  const last: PaginationEntry = { kind: "page", page: maxPages };
  const startEllipsis: PaginationEntry = { kind: "ellipsis", side: "start" };
  const endEllipsis: PaginationEntry = { kind: "ellipsis", side: "end" };

  if (currentPage < FIRST_PAGE + EDGE_RUN - SIBLINGS) {
    return [...pageRange(FIRST_PAGE, EDGE_RUN), endEllipsis, last];
  }

  if (currentPage > maxPages - EDGE_RUN + SIBLINGS) {
    return [
      first,
      startEllipsis,
      ...pageRange(maxPages - EDGE_RUN + 1, maxPages),
    ];
  }

  return [
    first,
    startEllipsis,
    ...pageRange(currentPage - SIBLINGS, currentPage + SIBLINGS),
    endEllipsis,
    last,
  ];
}

export function ListPagination({
  currentPage,
  totalPages,
  from,
}: ListPaginationProps) {
  const maxPages = Math.min(totalPages, MAX_PAGES);
  const items = getPaginationItems(currentPage, maxPages);

  return (
    <Pagination>
      <PaginationContent className="min-w-0 gap-0.5 sm:gap-1">
        <PaginationItem className="min-w-0">
          <PaginationPrevious
            from={from}
            to="."
            search={(prev) => ({
              ...prev,
              page: Math.max(FIRST_PAGE, currentPage - 1),
            })}
            aria-disabled={currentPage <= FIRST_PAGE}
            disabled={currentPage <= FIRST_PAGE}
            className={cn(
              "max-w-full max-sm:w-9 max-sm:px-0!",
              currentPage <= FIRST_PAGE && "pointer-events-none opacity-50",
            )}
          />
        </PaginationItem>

        {items.map((item) =>
          item.kind === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${item.side}`} className="min-w-0">
              <PaginationEllipsis className="max-w-full" />
            </PaginationItem>
          ) : (
            <PaginationItem key={item.page} className="min-w-0">
              <PaginationLink
                from={from}
                to="."
                search={(prev) => ({
                  ...prev,
                  page: item.page,
                })}
                isActive={currentPage === item.page}
                className="max-w-full"
              >
                {item.page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem className="min-w-0">
          <PaginationNext
            from={from}
            to="."
            search={(prev) => ({
              ...prev,
              page: Math.min(maxPages, currentPage + 1),
            })}
            aria-disabled={currentPage >= maxPages}
            disabled={currentPage >= maxPages}
            className={cn(
              "max-w-full max-sm:w-9 max-sm:px-0!",
              currentPage >= maxPages && "pointer-events-none opacity-50",
            )}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

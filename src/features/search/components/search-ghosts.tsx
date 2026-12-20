import { MAX_RESULTS } from "@/features/search/constants";
import { cn } from "@/utils/cn";

const SMALL_GHOSTS = Array.from(
  { length: MAX_RESULTS - 1 },
  (_, index) => index,
);

function GhostText({ large }: { large?: boolean }) {
  return (
    <span className="block flex-1">
      <span
        className={cn(
          "block h-5 w-7/10 animate-pulse rounded-lg bg-card",
          large && "h-8",
        )}
      />
      <span className="mt-2.5 block h-5 w-2/5 animate-pulse rounded-lg bg-card" />
    </span>
  );
}

export function SearchGhosts() {
  return (
    <div
      aria-hidden
      className="grid content-start gap-x-3 gap-y-2 max-md:-mx-2.5 md:grid-flow-col md:grid-cols-2 md:grid-rows-6 lg:grid-cols-13 lg:grid-rows-3"
    >
      <span className="block self-start p-3.5 pb-5 max-md:p-2.5 max-md:pb-4 md:row-span-6 lg:col-span-5 lg:row-span-3">
        <span className="mb-4.5 block aspect-video animate-pulse rounded-art bg-card" />
        <GhostText large />
      </span>
      {SMALL_GHOSTS.map((ghost) => (
        <span
          key={ghost}
          className="flex items-center gap-4.5 p-2.5 lg:col-span-4"
        >
          <span className="block aspect-2/3 w-16 shrink-0 animate-pulse rounded-control bg-card lg:w-20" />
          <GhostText />
        </span>
      ))}
    </div>
  );
}

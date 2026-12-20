import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { useQuery } from "@tanstack/react-query";
import { SearchIcon, XIcon } from "lucide-react";
import { useState } from "react";

import { Face } from "@/components/branding/face";
import { Button } from "@/components/ui/button";
import { mediaQueries } from "@/features/media/api/queries";
import type { MediaListItem } from "@/features/media/types";
import { searchQueries } from "@/features/search/api/queries";
import { SearchGhosts } from "@/features/search/components/search-ghosts";
import { SearchOption } from "@/features/search/components/search-option";
import type { OptionLook } from "@/features/search/components/search-option";
import {
  MAX_QUERY_LENGTH,
  MIN_QUERY_LENGTH,
  SEARCH_DEBOUNCE_MS,
} from "@/features/search/constants";
import type { SearchResult } from "@/features/search/types";
import { normalizeQuery } from "@/features/search/utils/normalize-query";
import { cn } from "@/utils/cn";
import { useDebouncedValue } from "@/utils/use-debounced-value";

const MAX_TRENDING = 6;
const NO_RESULTS: SearchResult[] = [];

type View =
  | "trending"
  | "first-search"
  | "dimmed"
  | "results"
  | "empty"
  | "error";

function toTrendingResult(item: MediaListItem): SearchResult {
  return {
    type: item.type,
    id: item.id,
    title: item.title,
    rating: item.rating,
    year: item.date,
    imagePath: item.posterPath,
  };
}

function bestLook(result: SearchResult): OptionLook {
  return result.type !== "person" && result.widePath ? "wide" : "side";
}

function statusText(view: View, count: number, typed: string): string {
  switch (view) {
    case "first-search":
    case "dimmed": {
      return "Searching…";
    }

    case "results": {
      return count === 1 ? "1 result" : `${count} results`;
    }

    case "empty": {
      return `No results for ${typed}.`;
    }

    case "error": {
      return "Search isn't working right now. Try again in a moment.";
    }

    default: {
      return "";
    }
  }
}

type SearchPanelProps = {
  onPick: (samePage: boolean) => void;
};

export function SearchPanel({ onPick }: SearchPanelProps) {
  const [value, setValue] = useState("");
  const [usedKeys, setUsedKeys] = useState(false);
  const [shown, setShown] = useState(NO_RESULTS);
  const query = normalizeQuery(value);
  const debouncedQuery = useDebouncedValue(query, SEARCH_DEBOUNCE_MS);
  const search = useQuery(searchQueries.results(debouncedQuery));
  const trending = useQuery(mediaQueries.trending());
  const isShort = query.length < MIN_QUERY_LENGTH;
  const isPending = !isShort && (query !== debouncedQuery || search.isFetching);
  const settled = isPending || isShort ? undefined : search.data;

  if (isShort && shown !== NO_RESULTS) {
    setShown(NO_RESULTS);
  } else if (settled && settled !== shown) {
    setShown(settled);
  }

  let view: View = "results";

  if (isShort) {
    view = "trending";
  } else if (isPending) {
    view = shown.length > 0 ? "dimmed" : "first-search";
  } else if (search.isError) {
    view = "error";
  } else if (shown.length === 0) {
    view = "empty";
  }

  const isResults = view === "results" || view === "dimmed";
  const trendingResults = (trending.data ?? [])
    .slice(0, MAX_TRENDING)
    .map(toTrendingResult);
  const showsTrending = view === "trending" || view === "empty";
  const items = isResults ? shown : showsTrending ? trendingResults : [];
  const typed = value.trim();

  return (
    <Autocomplete.Root
      open
      inline
      mode="none"
      items={items}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        setUsedKeys(false);
      }}
      itemToStringValue={(result: SearchResult) => result.title}
      autoHighlight={view === "results" ? "always" : false}
      highlightItemOnHover={false}
    >
      <div
        data-keys={usedKeys || undefined}
        className="wrap pt-4 pb-14 max-md:pt-3 max-md:pb-10 md:min-h-155"
      >
        <div className="mb-9 flex items-center gap-5 max-md:mb-6 max-md:gap-3">
          <SearchIcon
            aria-hidden
            className="size-8.5 shrink-0 text-primary max-md:size-6"
          />
          <Autocomplete.Input
            data-search-input
            ref={(input) => input?.focus({ preventScroll: true })}
            type="text"
            enterKeyHint="go"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={MAX_QUERY_LENGTH}
            aria-label="Search movies, TV shows and people"
            placeholder="Titles or people"
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                setUsedKeys(true);
              }

              if (event.key === "Enter" && view === "dimmed") {
                event.preventDefault();
                event.preventBaseUIHandler();
              }
            }}
            className="h-24 min-w-0 flex-1 truncate bg-transparent text-5xl leading-tight font-extrabold tracking-tight text-foreground caret-primary outline-none placeholder:text-muted-foreground max-md:h-11.5 max-md:text-2xl xl:text-6xl"
          />
          <Dialog.Close
            render={
              <Button
                variant="quiet"
                size="icon"
                aria-label="Close search"
                className="self-start max-md:self-center"
              />
            }
          >
            <XIcon />
          </Dialog.Close>
        </div>

        <Autocomplete.Status className="sr-only">
          {statusText(view, shown.length, typed)}
        </Autocomplete.Status>

        {view === "empty" ? (
          <div className="mb-11 flex items-center gap-8 max-md:mb-9 max-md:grid max-md:gap-5.5">
            <Face mood="surprised" className="size-32 max-md:size-24" />
            <div>
              <h2 className="text-4xl leading-tight font-extrabold tracking-tight wrap-anywhere max-md:text-3xl">
                No results for “{typed}”
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                Check the spelling, or try a shorter title.
              </p>
            </div>
          </div>
        ) : null}

        {view === "error" ? (
          <div className="mb-11 flex items-center gap-8 max-md:mb-9 max-md:grid max-md:gap-5.5">
            <Face mood="sad" className="size-32 max-md:size-24" />
            <div>
              <h2 className="text-4xl leading-tight font-extrabold tracking-tight max-md:text-3xl">
                Search isn’t working right now
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                Try again in a moment.
              </p>
              <Button
                className="mt-5.5"
                onClick={() => {
                  document
                    .querySelector<HTMLInputElement>("[data-search-input]")
                    ?.focus();
                  void search.refetch();
                }}
              >
                Try again
              </Button>
            </div>
          </div>
        ) : null}

        {showsTrending && trendingResults.length > 0 ? (
          <h2 className="mb-4.5 text-xl font-extrabold">Trending today</h2>
        ) : null}

        {view === "first-search" ? <SearchGhosts /> : null}

        <Autocomplete.List
          aria-label={isResults ? "Results" : "Trending today"}
          aria-busy={view === "dimmed" || undefined}
          onTouchMove={() => {
            if (
              document.activeElement instanceof HTMLInputElement &&
              document.activeElement.dataset.searchInput !== undefined
            ) {
              document.activeElement.blur();
            }
          }}
          className={cn(
            "grid transition-opacity empty:hidden aria-busy:opacity-45",
            isResults &&
              "content-start gap-x-3 gap-y-2 max-md:-mx-2.5 md:grid-flow-col md:grid-cols-2 md:grid-rows-6 lg:grid-cols-13 lg:grid-rows-3",
            showsTrending && "-mx-2.5 md:grid-cols-6",
          )}
        >
          {(result: SearchResult, index: number) => {
            const isBest = isResults && index === 0;

            return (
              <SearchOption
                key={`${result.type}-${result.id}`}
                result={result}
                look={isBest ? bestLook(result) : isResults ? "row" : "poster"}
                onPick={onPick}
                className={cn(
                  isBest &&
                    "self-start md:row-span-6 lg:col-span-5 lg:row-span-3",
                  isResults && !isBest && "lg:col-span-4",
                )}
              />
            );
          }}
        </Autocomplete.List>
      </div>
    </Autocomplete.Root>
  );
}

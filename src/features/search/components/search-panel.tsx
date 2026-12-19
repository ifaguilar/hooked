import { Autocomplete } from "@base-ui/react/autocomplete";
import { useQuery } from "@tanstack/react-query";
import { SearchIcon } from "lucide-react";
import { useState } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { searchQueries } from "@/features/search/api/queries";
import { SearchResultItem } from "@/features/search/components/search-result-item";
import {
  MIN_QUERY_LENGTH,
  SEARCH_DEBOUNCE_MS,
} from "@/features/search/constants";
import type { SearchResult } from "@/features/search/types";
import { normalizeQuery } from "@/features/search/utils/normalize-query";
import { cn } from "@/utils/cn";
import { useDebouncedValue } from "@/utils/use-debounced-value";

type SearchStatus = "idle" | "loading" | "error" | "ready";

function getStatusMessage(
  status: SearchStatus,
  query: string,
  count: number,
): string {
  switch (status) {
    case "idle": {
      return `Type at least ${MIN_QUERY_LENGTH} characters.`;
    }

    case "loading": {
      return "Searching…";
    }

    case "error": {
      return "Search isn't working right now. Try again in a moment.";
    }

    default: {
      if (count === 0) {
        return `No results for “${query}”.`;
      }

      return count === 1 ? "1 result" : `${count} results`;
    }
  }
}

type SearchPanelProps = {
  onSelect: () => void;
};

export function SearchPanel({ onSelect }: SearchPanelProps) {
  const [value, setValue] = useState("");
  const query = normalizeQuery(value);
  const debouncedQuery = useDebouncedValue(query, SEARCH_DEBOUNCE_MS);
  const { data, isError, isFetching } = useQuery(
    searchQueries.results(debouncedQuery),
  );

  let status: SearchStatus = "ready";

  if (query.length < MIN_QUERY_LENGTH) {
    status = "idle";
  } else if (query !== debouncedQuery || isFetching) {
    status = "loading";
  } else if (isError) {
    status = "error";
  }

  const results = status === "idle" || status === "error" ? [] : (data ?? []);
  const hasResults = results.length > 0;

  return (
    <Autocomplete.Root
      open
      inline
      mode="none"
      items={results}
      value={value}
      onValueChange={setValue}
      itemToStringValue={(result: SearchResult) => result.title}
      autoHighlight={status === "ready" ? "always" : false}
      keepHighlight
    >
      <InputGroup className="h-11">
        <Autocomplete.Input
          render={<InputGroupInput type="text" enterKeyHint="go" />}
          aria-label="Search movies, TV shows and people"
          placeholder="Search movies, TV shows, people…"
        />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>

      <Autocomplete.Status
        className={cn(
          "px-3 text-sm text-muted-foreground",
          hasResults && "sr-only",
        )}
      >
        {getStatusMessage(status, query, results.length)}
      </Autocomplete.Status>

      <Autocomplete.List
        aria-busy={status === "loading"}
        className="-mx-2 max-h-[min(60dvh,30rem)] overflow-y-auto overscroll-contain transition-opacity empty:hidden aria-busy:opacity-60"
      >
        {(result: SearchResult) => (
          <SearchResultItem
            key={`${result.type}-${result.id}`}
            result={result}
            onSelect={onSelect}
          />
        )}
      </Autocomplete.List>
    </Autocomplete.Root>
  );
}

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Link, linkOptions } from "@tanstack/react-router";
import { FilmIcon, TvIcon, UserIcon } from "lucide-react";

import type { SearchResult } from "@/features/search/types";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";

const IMAGE_WIDTH = 40;
const IMAGE_HEIGHT = 60;

const RESULT_TYPES = {
  movie: {
    label: "Movie",
    Icon: FilmIcon,
    src: "w92",
    srcSet: ["w92", "w154"],
  },
  tv: { label: "TV show", Icon: TvIcon, src: "w92", srcSet: ["w92", "w154"] },
  person: {
    label: "Person",
    Icon: UserIcon,
    src: "w185",
    srcSet: ["w45", "w185"],
  },
} as const;

function getResultLink({ type, id }: SearchResult) {
  switch (type) {
    case "movie": {
      return linkOptions({ to: "/movies/$movieId", params: { movieId: id } });
    }

    case "tv": {
      return linkOptions({
        to: "/tv-shows/$tvShowId",
        params: { tvShowId: id },
      });
    }

    default: {
      return linkOptions({ to: "/people/$personId", params: { personId: id } });
    }
  }
}

type SearchResultItemProps = {
  result: SearchResult;
  onSelect: () => void;
};

export function SearchResultItem({ result, onSelect }: SearchResultItemProps) {
  const { label, Icon, src, srcSet } = RESULT_TYPES[result.type];

  return (
    <Autocomplete.Item
      value={result}
      tabIndex={-1}
      onClick={onSelect}
      render={<Link {...getResultLink(result)} preload={false} />}
      className="flex scroll-my-1 items-center gap-3 rounded-2xl p-2 outline-none data-highlighted:bg-accent data-highlighted:ring-2 data-highlighted:ring-ring data-highlighted:ring-inset"
    >
      <span className="flex h-15 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted">
        {result.imagePath ? (
          <img
            src={getTMDBImageUrl(result.imagePath, src)}
            srcSet={getTMDBImageSrcSet(result.imagePath, srcSet)}
            sizes={`${IMAGE_WIDTH}px`}
            width={IMAGE_WIDTH}
            height={IMAGE_HEIGHT}
            alt=""
            className="size-full object-cover"
          />
        ) : (
          <Icon className="size-4 text-muted-foreground" />
        )}
      </span>
      <span className="min-w-0">
        <span className="line-clamp-2 font-medium">{result.title}</span>{" "}
        <span className="text-muted-foreground">
          {result.detail ? `${label} · ${result.detail}` : label}
        </span>
      </span>
    </Autocomplete.Item>
  );
}

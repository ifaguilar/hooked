import { Autocomplete } from "@base-ui/react/autocomplete";
import { Link, linkOptions } from "@tanstack/react-router";

import { Picture } from "@/components/layout/picture";
import { Rating } from "@/features/media/components/rating";
import type { SearchResult } from "@/features/search/types";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

export type OptionLook = "row" | "wide" | "side" | "poster";

const TYPE_LABELS = { movie: "Movie", tv: "TV show" } as const;

function resultLink({ type, id }: SearchResult) {
  if (type === "movie") {
    return linkOptions({ to: "/movies/$movieId", params: { movieId: id } });
  }

  if (type === "tv") {
    return linkOptions({ to: "/tv-shows/$tvShowId", params: { tvShowId: id } });
  }

  return linkOptions({ to: "/people/$personId", params: { personId: id } });
}

function OptionPicture({
  result,
  look,
}: {
  result: SearchResult;
  look: OptionLook;
}) {
  const isPerson = result.type === "person";

  if (look === "wide") {
    return (
      <Picture
        src={getTMDBImageUrl(result.widePath, "w780")}
        srcSet={getTMDBImageSrcSet(result.widePath, ["w780", "w1280"])}
        sizes="(min-width: 64rem) 40vw, (min-width: 50.0625rem) 50vw, 100vw"
        className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover/option:scale-105 motion-reduce:transition-none"
      />
    );
  }

  const large = look === "side" || look === "poster";
  const sizes = isPerson
    ? (["w185", "h632"] as const)
    : (["w185", "w342"] as const);

  return (
    <Picture
      src={getTMDBImageUrl(result.imagePath, large ? sizes[1] : "w185")}
      srcSet={
        large
          ? getTMDBImageSrcSet(result.imagePath, sizes)
          : getTMDBImageSrcSet(result.imagePath, ["w92", "w185"])
      }
      sizes={
        look === "row"
          ? "80px"
          : "(min-width: 64rem) 16vw, (min-width: 50.0625rem) 30vw, 64px"
      }
      className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover/option:scale-105 motion-reduce:transition-none"
    />
  );
}

type SearchOptionProps = {
  result: SearchResult;
  look: OptionLook;
  className?: string;
  onPick: (samePage: boolean) => void;
};

export function SearchOption({
  result,
  look,
  className,
  onPick,
}: SearchOptionProps) {
  const isLarge = look === "wide" || look === "side";

  return (
    <Autocomplete.Item
      value={result}
      render={
        <Link
          {...resultLink(result)}
          preload={false}
          data-grow={`search:${result.type}-${result.id}`}
          onClick={(event) => {
            const samePage =
              event.currentTarget.pathname === window.location.pathname;

            if (samePage) {
              event.preventDefault();
            }

            onPick(samePage);
          }}
        />
      }
      className={cn(
        "group/option flex min-w-0 items-center gap-4.5 rounded-art p-2.5 transition-colors hover:bg-secondary data-highlighted:bg-secondary in-data-keys:data-highlighted:outline-3 in-data-keys:data-highlighted:-outline-offset-3 in-data-keys:data-highlighted:outline-foreground forced-colors:data-highlighted:outline-3",
        look === "wide" && "block p-3.5 pb-5 max-md:p-2.5 max-md:pb-4",
        look === "side" && "items-start p-3.5 max-md:p-2.5",
        look === "poster" && "md:block",
        className,
      )}
    >
      <span
        data-grow-picture
        className={cn(
          "block shrink-0 overflow-hidden bg-card",
          look === "row" && "aspect-2/3 w-16 rounded-control lg:w-20",
          look === "wide" && "mb-4.5 aspect-video w-full rounded-art",
          look === "side" &&
            (result.type === "person"
              ? "aspect-4/5 w-5/12 rounded-art"
              : "aspect-2/3 w-1/3 rounded-art"),
          look === "poster" &&
            "aspect-2/3 w-16 rounded-control md:mb-3.5 md:w-full md:rounded-art",
        )}
      >
        <OptionPicture result={result} look={look} />
      </span>
      <span className={cn("block min-w-0", look === "wide" && "px-1.5")}>
        <strong
          className={cn(
            "block text-lg font-bold",
            isLarge && "text-3xl font-extrabold tracking-tight md:text-4xl",
          )}
        >
          {result.title}
        </strong>
        <small className="flex flex-wrap gap-x-3.5 gap-y-0.5 text-base text-muted-foreground">
          {result.rating ? <Rating value={result.rating} /> : null}
          {result.type === "person" ? (
            <span>{result.note}</span>
          ) : (
            <>
              <span>{TYPE_LABELS[result.type]}</span>
              {result.year ? <span>{result.year}</span> : null}
            </>
          )}
        </small>
      </span>
    </Autocomplete.Item>
  );
}

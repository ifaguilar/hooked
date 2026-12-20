import { Link } from "@tanstack/react-router";
import { PlayIcon } from "lucide-react";

import { Picture } from "@/components/layout/picture";
import { Button, buttonVariants } from "@/components/ui/button";
import type { FeaturedTitle } from "@/features/home/types";
import { Rating } from "@/features/media/components/rating";
import type { MediaVideo } from "@/features/media/types";
import { mediaLink } from "@/features/media/utils/media-link";
import { useVisitState } from "@/lib/router/use-visit-state";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";
import { withPickTransition } from "@/utils/pick-transition";

const LONG_TITLE_LENGTH = 18;

const pickedByVisit = new Map<string, string>();

type FeaturedTitlesProps = {
  titles: FeaturedTitle[];
  onPlay: (title: string, video: MediaVideo) => void;
};

function growLabel({ type, id }: FeaturedTitle): string {
  return `featured:${type}-${id}`;
}

export function FeaturedTitles({ titles, onPlay }: FeaturedTitlesProps) {
  const [picked, setPicked] = useVisitState(pickedByVisit, "");
  const current =
    titles.find((title) => growLabel(title) === picked) ?? titles[0];

  if (!current) {
    return null;
  }

  function pick(title: FeaturedTitle) {
    if (title !== current) {
      withPickTransition(() => setPicked(growLabel(title)));
    }
  }

  return (
    <section
      aria-label="Featured"
      className="wrap isolate grid grid-cols-1 pt-1 md:pt-2"
    >
      <FeaturedPicture key={growLabel(current)} title={current} />

      <div className="mt-6.5 grid md:mt-8.5">
        {titles.map((title) => (
          <FeaturedCopy
            key={growLabel(title)}
            title={title}
            isCurrent={title === current}
            onPlay={onPlay}
          />
        ))}
      </div>

      {titles.length > 1 ? (
        <FeaturedPicker titles={titles} current={current} onPick={pick} />
      ) : null}
    </section>
  );
}

function FeaturedPicture({ title }: { title: FeaturedTitle }) {
  const preview = getTMDBImageUrl(title.backdropPath, "w300");

  return (
    <div className="relative">
      <Picture src={preview} fallback={null} className="featured-glow" />
      <div
        data-grow-picture={growLabel(title)}
        style={{ backgroundImage: `url(${preview})` }}
        className="featured-frame overflow-hidden rounded-frame bg-card"
      >
        <Picture
          src={getTMDBImageUrl(title.backdropPath, "w1280")}
          srcSet={getTMDBImageSrcSet(title.backdropPath, [
            "w780",
            "w1280",
            "w1920",
          ])}
          sizes="(min-width: 1600px) 1472px, 92vw"
          fetchPriority="high"
          className="stage-art"
        />
      </div>
    </div>
  );
}

type FeaturedCopyProps = {
  title: FeaturedTitle;
  isCurrent: boolean;
  onPlay: FeaturedTitlesProps["onPlay"];
};

function FeaturedCopy({ title, isCurrent, onPlay }: FeaturedCopyProps) {
  const { rating, date, length, genre, overview, trailer } = title;
  const details = [date, length, genre].filter(Boolean);

  return (
    <article
      data-featured-copy={isCurrent || undefined}
      className={cn(
        "col-start-1 row-start-1 flex min-w-0 flex-col gap-4.5 md:grid md:grid-cols-5 md:items-start md:gap-16",
        !isCurrent && "invisible",
      )}
    >
      <div className="grid min-w-0 gap-4.5 md:col-span-3">
        <h1
          data-long={title.title.length > LONG_TITLE_LENGTH || undefined}
          className="featured-title"
        >
          {title.title}
        </h1>
        <p className="flex flex-wrap items-center gap-x-4.5 gap-y-1 font-semibold">
          {rating ? <Rating value={rating} /> : null}
          {details.map((detail) => (
            <span key={detail}>{detail}</span>
          ))}
        </p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4.5 md:col-span-2">
        {overview ? (
          <p className="line-clamp-3 max-w-lg text-pretty">{overview}</p>
        ) : null}
        <div className="mt-auto flex flex-wrap gap-3 md:mt-0">
          {trailer ? (
            <Button
              onClick={() => onPlay(title.title, trailer)}
              className="px-4.5 md:px-6"
            >
              <PlayIcon aria-hidden className="fill-current" />
              Watch trailer
            </Button>
          ) : null}
          <Link
            {...mediaLink(title)}
            data-grow={growLabel(title)}
            className={buttonVariants({
              variant: "quiet",
              className: "px-4.5 md:px-6",
            })}
          >
            See details
          </Link>
        </div>
      </div>
    </article>
  );
}

type FeaturedPickerProps = {
  titles: FeaturedTitle[];
  current: FeaturedTitle;
  onPick: (title: FeaturedTitle) => void;
};

function FeaturedPicker({ titles, current, onPick }: FeaturedPickerProps) {
  return (
    <ul
      aria-label="Featured titles"
      className="scroll-row mt-4 md:mx-0 md:mt-8 md:grid-flow-row md:grid-cols-5 md:justify-normal md:gap-4 md:overflow-visible md:px-0"
    >
      {titles.map((title) => (
        <li key={growLabel(title)} className="w-33 md:w-auto">
          <button
            type="button"
            aria-pressed={title === current}
            onClick={() => onPick(title)}
            className="group block w-full rounded-art text-left text-sm leading-tight font-semibold text-muted-foreground transition-colors hover:text-foreground aria-pressed:text-foreground md:text-base"
          >
            <span className="block aspect-5/2 overflow-hidden rounded-art bg-card ring-primary ring-offset-4 ring-offset-background group-aria-pressed:ring-3 forced-colors:group-aria-pressed:outline-3">
              <Picture
                src={getTMDBImageUrl(title.backdropPath, "w300")}
                className="size-full object-cover opacity-60 transition-opacity duration-300 group-hover:opacity-100 group-aria-pressed:opacity-100 contrast-more:opacity-100"
              />
            </span>
            <span className="mt-2.5 block wrap-break-word">{title.title}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

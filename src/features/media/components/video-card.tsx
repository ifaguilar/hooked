import { PlayIcon } from "lucide-react";
import type { ReactNode } from "react";

type VideoCardProps = {
  title: string;
  detail: string;
  picture: ReactNode;
  onPlay: () => void;
};

export function VideoCard({ title, detail, picture, onPlay }: VideoCardProps) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className="group block w-full rounded-art text-left"
    >
      <span className="relative block aspect-video overflow-hidden rounded-art bg-card">
        {picture}
        <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-control bg-primary text-primary-foreground transition-transform duration-300 ease-out-soft group-first/item:size-14 group-hover:scale-110 forced-colors:border">
          <PlayIcon aria-hidden className="size-5 fill-current" />
        </span>
      </span>
      <span className="sr-only">Play </span>
      <strong className="mt-3.5 block leading-tight font-bold text-balance wrap-break-word group-first/item:text-xl md:group-first/item:text-2xl">
        {title}
      </strong>
      <span className="mt-1 line-clamp-2 text-sm text-muted-foreground">
        {detail}
      </span>
    </button>
  );
}

export function VideoCardGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-4 md:gap-x-5 md:gap-y-7">
      {children}
    </ul>
  );
}

export function VideoCardGridItem({ children }: { children: ReactNode }) {
  return (
    <li className="group/item first:col-span-2 md:first:row-span-2">
      {children}
    </li>
  );
}

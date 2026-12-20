import { buttonVariants } from "@/components/ui/button";
import type { MediaPage } from "@/features/media/types";
import { WHERE_TO_WATCH_ID } from "@/features/watch/components/where-to-watch";

type MediaActionsProps = {
  page: MediaPage;
};

export function MediaActions({ page }: MediaActionsProps) {
  if (!page.hasServices) {
    return null;
  }

  return (
    <div className="mt-2 flex flex-wrap gap-3">
      <a
        href={`#${WHERE_TO_WATCH_ID}`}
        className={buttonVariants({ variant: "quiet" })}
      >
        Where to watch
      </a>
    </div>
  );
}

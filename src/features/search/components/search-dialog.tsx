import { lazyRouteComponent } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";
import { Suspense, useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

const SearchDialogContent = lazyRouteComponent(
  () => import("@/features/search/components/search-dialog-content"),
  "SearchDialogContent",
);

function preloadContent() {
  void SearchDialogContent.preload?.();
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (nextOpen) {
      setHasOpened(true);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Search"
            onPointerEnter={preloadContent}
            onFocus={preloadContent}
          >
            <SearchIcon />
          </Button>
        }
      />
      {hasOpened ? (
        <Suspense fallback={null}>
          <SearchDialogContent onSelect={() => setOpen(false)} />
        </Suspense>
      ) : null}
    </Dialog>
  );
}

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

type SearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [hasOpened, setHasOpened] = useState(false);

  if (open && !hasOpened) {
    setHasOpened(true);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="quiet"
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
          <SearchDialogContent onSelect={() => onOpenChange(false)} />
        </Suspense>
      ) : null}
    </Dialog>
  );
}

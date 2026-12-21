import { Dialog } from "@base-ui/react/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { lazyRouteComponent, useRouter } from "@tanstack/react-router";
import { Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { mediaQueries } from "@/features/media/api/queries";

export const searchHandle = Dialog.createHandle();

const SearchPanel = lazyRouteComponent(
  () => import("@/features/search/components/search-panel"),
  "SearchPanel",
);

function focusPageContent() {
  document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true });
}

export function SearchTrigger(props: Dialog.Trigger.Props) {
  const queryClient = useQueryClient();

  function preload() {
    void SearchPanel.preload?.();
    void queryClient.prefetchQuery(mediaQueries.trending());
  }

  return (
    <Dialog.Trigger
      handle={searchHandle}
      onPointerEnter={preload}
      onFocus={preload}
      {...props}
    />
  );
}

export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const pickedRef = useRef(false);

  useEffect(
    () =>
      router.subscribe("onResolved", () => {
        if (!pickedRef.current) {
          return;
        }

        pickedRef.current = false;
        flushSync(() => {
          setInstant(true);
          setOpen(false);
        });
        focusPageContent();
      }),
    [router],
  );

  useEffect(() => {
    if (!open || !("CloseWatcher" in window)) {
      return undefined;
    }

    const watcher = new CloseWatcher();

    watcher.addEventListener("close", () => setOpen(false));

    return () => watcher.destroy();
  }, [open]);

  return (
    <Dialog.Root
      handle={searchHandle}
      open={open}
      onOpenChange={(next) => {
        setInstant(false);
        setOpen(next);
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop
          data-instant={instant || undefined}
          className="fixed inset-0 z-50 bg-black/80 transition-opacity duration-350 data-ending-style:opacity-0 data-instant:hidden data-starting-style:opacity-0"
        />
        <Dialog.Viewport className="fixed inset-0 z-50">
          <Dialog.Popup
            data-search-open
            data-instant={instant || undefined}
            initialFocus={() =>
              document.querySelector<HTMLInputElement>("[data-search-input]")
            }
            finalFocus={() => !pickedRef.current}
            className="search-popup max-h-dvh overflow-y-auto overscroll-contain rounded-b-frame bg-background transition duration-500 ease-out-soft outline-none data-ending-style:-translate-y-10 data-ending-style:opacity-0 data-instant:hidden data-starting-style:-translate-y-10 data-starting-style:opacity-0 motion-reduce:translate-y-0 max-md:h-dvh max-md:rounded-none"
          >
            <Dialog.Title className="sr-only">Search</Dialog.Title>
            <Suspense fallback={null}>
              <SearchPanel
                onPick={(samePage) => {
                  if (samePage) {
                    setOpen(false);
                  } else {
                    pickedRef.current = true;
                  }
                }}
              />
            </Suspense>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

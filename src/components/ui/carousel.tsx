import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

// Sub-pixel scroll offsets still count as "at the edge".
const EDGE_TOLERANCE_PX = 1;

type CarouselContextValue = {
  setViewport: (element: HTMLDivElement | null) => void;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const context = useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

// A native scroll-snap row: swipe, trackpad, keyboard and the scrollbar all
// work without JavaScript; the buttons scroll one view at a time.
export function Carousel({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!viewport) return () => {};

      const resizeObserver = new ResizeObserver(onChange);
      viewport.addEventListener("scroll", onChange, { passive: true });
      resizeObserver.observe(viewport);

      return () => {
        viewport.removeEventListener("scroll", onChange);
        resizeObserver.disconnect();
      };
    },
    [viewport],
  );

  const canScrollPrev = useSyncExternalStore(
    subscribe,
    () => (viewport?.scrollLeft ?? 0) > EDGE_TOLERANCE_PX,
    () => false,
  );

  const canScrollNext = useSyncExternalStore(
    subscribe,
    () =>
      viewport !== null &&
      viewport.scrollLeft + viewport.clientWidth <
        viewport.scrollWidth - EDGE_TOLERANCE_PX,
    () => false,
  );

  const scrollPrev = useCallback(() => {
    viewport?.scrollBy({ left: -viewport.clientWidth });
  }, [viewport]);

  const scrollNext = useCallback(() => {
    viewport?.scrollBy({ left: viewport.clientWidth });
  }, [viewport]);

  return (
    <CarouselContext.Provider
      value={{
        setViewport,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({
  className,
  ...props
}: ComponentProps<"div">) {
  const { setViewport } = useCarousel();

  return (
    <div
      ref={setViewport}
      className="snap-x snap-mandatory scroll-pl-1 scrollbar-thin overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth"
      data-slot="carousel-content"
    >
      <div className={cn("-ml-4 flex p-1", className)} {...props} />
    </div>
  );
}

export function CarouselItem({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        // Snap to the content, not the gutter padding before it.
        "min-w-0 shrink-0 grow-0 basis-full snap-start pl-4 -scroll-ml-4",
        className,
      )}
      {...props}
    />
  );
}

export function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: ComponentProps<typeof Button>) {
  const { scrollPrev, canScrollPrev } = useCarousel();

  return (
    <div className="absolute top-1/2 -left-12 -translate-y-1/2">
      <Button
        data-slot="carousel-previous"
        variant={variant}
        size={size}
        className={cn(
          "hidden touch-manipulation rounded-full lg:flex",
          className,
        )}
        disabled={!canScrollPrev}
        onClick={scrollPrev}
        {...props}
      >
        <ChevronLeftIcon />
        <span className="sr-only">Previous slide</span>
      </Button>
    </div>
  );
}

export function CarouselNext({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: ComponentProps<typeof Button>) {
  const { scrollNext, canScrollNext } = useCarousel();

  return (
    <div className="absolute top-1/2 -right-12 -translate-y-1/2">
      <Button
        data-slot="carousel-next"
        variant={variant}
        size={size}
        className={cn(
          "hidden touch-manipulation rounded-full lg:flex",
          className,
        )}
        disabled={!canScrollNext}
        onClick={scrollNext}
        {...props}
      >
        <ChevronRightIcon />
        <span className="sr-only">Next slide</span>
      </Button>
    </div>
  );
}

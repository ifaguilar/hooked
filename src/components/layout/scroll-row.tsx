import { useMatch } from "@tanstack/react-router";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { PageSection } from "@/components/layout/page-section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";

const EDGE_TOLERANCE_PX = 2;
const PAGE_FRACTION = 0.8;

type ScrollRowProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

export function ScrollRow({ title, action, children }: ScrollRowProps) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const pathname = useMatch({
    strict: false,
    select: (match) => match.pathname,
  });

  useEffect(() => {
    const row = rowRef.current;

    if (!row) {
      return undefined;
    }

    function update() {
      if (!row) {
        return;
      }

      const end = row.scrollWidth - row.clientWidth - EDGE_TOLERANCE_PX;

      setAtStart(row.scrollLeft <= EDGE_TOLERANCE_PX);
      setAtEnd(row.scrollLeft >= end);
    }

    const observer = new ResizeObserver(update);

    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function scroll(direction: 1 | -1) {
    const row = rowRef.current;

    row?.scrollBy({
      left: direction * row.clientWidth * PAGE_FRACTION,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  const fits = atStart && atEnd;

  return (
    <PageSection>
      <SectionHeading title={title}>
        {action}
        {fits ? null : (
          <div className="hidden gap-2 md:flex">
            <Button
              variant="quiet"
              size="icon"
              aria-label={`Scroll ${title} back`}
              aria-disabled={atStart}
              onClick={() => scroll(-1)}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              variant="quiet"
              size="icon"
              aria-label={`Scroll ${title} forward`}
              aria-disabled={atEnd}
              onClick={() => scroll(1)}
            >
              <ChevronRightIcon />
            </Button>
          </div>
        )}
      </SectionHeading>
      <ul
        ref={rowRef}
        data-scroll-restoration-id={`${pathname}:${title}`}
        className="scroll-row"
      >
        {children}
      </ul>
    </PageSection>
  );
}

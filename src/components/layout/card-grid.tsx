import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export const PRIORITY_CARD_COUNT = 8;

export function CardGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-6 md:gap-x-5 md:gap-y-10">
      {children}
    </ul>
  );
}

type CardGridItemProps = {
  wide?: boolean;
  children: ReactNode;
};

export function CardGridItem({ wide, children }: CardGridItemProps) {
  return (
    <li
      className={cn(
        wide ? "col-span-2 md:col-span-3" : "md:col-span-2 xl:col-span-1",
      )}
    >
      {children}
    </li>
  );
}

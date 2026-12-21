import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

export function TypographyH1({ children, className }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "max-w-prose text-4xl leading-[0.95] font-black tracking-[-0.035em] text-balance",
        className,
      )}
    >
      {children}
    </h1>
  );
}

export function TypographyH2({ children, className }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.05] font-extrabold tracking-[-0.015em] text-balance",
        className,
      )}
    >
      {children}
    </h2>
  );
}

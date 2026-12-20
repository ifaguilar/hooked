import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

export function PageSection({
  children,
  className,
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={cn("flex min-w-0 flex-col gap-5 md:gap-6.5", className)}
      {...props}
    >
      {children}
    </section>
  );
}

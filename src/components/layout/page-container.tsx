import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

export function PageContainer({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "wrap flex flex-col gap-[clamp(72px,9vw,128px)] pt-10 md:pt-16",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

import type { ReactNode } from "react";

import { TypographyH2 } from "@/components/ui/typography";

type SectionHeadingProps = {
  title: string;
  children?: ReactNode;
};

export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className="flex items-end justify-between gap-4">
      <TypographyH2>{title}</TypographyH2>
      {children ? (
        <div className="flex shrink-0 items-center gap-5">{children}</div>
      ) : null}
    </div>
  );
}

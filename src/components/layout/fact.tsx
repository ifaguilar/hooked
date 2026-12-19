import type { ReactNode } from "react";

type FactProps = {
  label: string;
  children: ReactNode;
};

export function Fact({ label, children }: FactProps) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="text-sm font-semibold">{children}</dd>
    </div>
  );
}

import type { ReactNode } from "react";

type FactProps = {
  label: string;
  children: ReactNode;
};

export function Fact({ label, children }: FactProps) {
  return (
    <div className="min-w-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-lg leading-snug font-bold wrap-break-word">
        {children}
      </dd>
    </div>
  );
}

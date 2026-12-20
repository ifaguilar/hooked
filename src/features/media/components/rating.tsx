import { StarIcon } from "lucide-react";

import { cn } from "@/utils/cn";

type RatingProps = {
  value: string;
  className?: string;
};

export function Rating({ value, className }: RatingProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-bold text-foreground tabular-nums",
        className,
      )}
    >
      <StarIcon aria-hidden className="size-4 fill-rating text-rating" />
      <span className="sr-only">Rated </span>
      {value}
    </span>
  );
}

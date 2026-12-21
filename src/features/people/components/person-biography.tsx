import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const CLAMP_THRESHOLD_CHARS = 600;

type PersonBiographyProps = {
  paragraphs: string[];
};

export function PersonBiography({ paragraphs }: PersonBiographyProps) {
  const [expanded, setExpanded] = useState(false);
  const isLong = paragraphs.join(" ").length > CLAMP_THRESHOLD_CHARS;

  return (
    <div className="flex w-full max-w-[62ch] flex-col items-start gap-3 text-pretty wrap-anywhere md:text-lg">
      <div
        id="person-biography"
        className={cn("space-y-4", isLong && !expanded && "line-clamp-7")}
      >
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {isLong ? (
        <Button
          variant="link"
          size="text"
          aria-expanded={expanded}
          aria-controls="person-biography"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Show less" : "Read more"}
        </Button>
      ) : null}
    </div>
  );
}

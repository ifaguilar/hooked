import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const CLAMP_THRESHOLD_CHARS = 500;

type PersonBiographyProps = {
  name: string;
  paragraphs: string[];
};

export function PersonBiography({ name, paragraphs }: PersonBiographyProps) {
  const [expanded, setExpanded] = useState(false);

  if (paragraphs.length === 0) {
    return (
      <p className="text-muted-foreground">
        We don&apos;t have a biography for {name}.
      </p>
    );
  }

  const isLong = paragraphs.join(" ").length > CLAMP_THRESHOLD_CHARS;

  return (
    <div className="flex max-w-prose flex-col items-start gap-2">
      <div
        id="person-biography"
        className={cn(
          "flex flex-col gap-4 leading-relaxed text-muted-foreground",
          isLong && !expanded && "line-clamp-5",
        )}
      >
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {isLong ? (
        <Button
          variant="link"
          className="px-0"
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

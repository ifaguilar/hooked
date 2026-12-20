import { Link } from "@tanstack/react-router";
import { Fragment } from "react";

import { Fact } from "@/components/layout/fact";
import type { MediaFact } from "@/features/media/types";

type MediaFactsProps = {
  facts: MediaFact[];
  className?: string;
};

export function MediaFacts({ facts, className }: MediaFactsProps) {
  return (
    <dl className={className}>
      {facts.map(({ label, text, language, people }) => (
        <Fact key={label} label={label}>
          {people?.map(({ id, name }, index) => (
            <Fragment key={id}>
              {index > 0 ? ", " : null}
              <Link
                to="/people/$personId"
                params={{ personId: id }}
                className="text-link"
              >
                {name}
              </Link>
            </Fragment>
          ))}
          {text ? <span lang={language}>{text}</span> : null}
        </Fact>
      ))}
    </dl>
  );
}

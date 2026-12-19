import { Link } from "@tanstack/react-router";

import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
} from "@/components/ui/empty";
import { TypographyH1 } from "@/components/ui/typography";

export function RouterNotFound() {
  return (
    <Empty className="min-h-[60svh]">
      <EmptyHeader>
        <TypographyH1>Page not found</TypographyH1>
        <EmptyDescription>
          The address may be wrong, or the page may have been removed.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Link to="/" className={buttonVariants()}>
          Go home
        </Link>
      </EmptyContent>
    </Empty>
  );
}

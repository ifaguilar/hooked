import { Link, useRouter, useRouterState } from "@tanstack/react-router";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
} from "@/components/ui/empty";
import { TypographyH1 } from "@/components/ui/typography";

const RETRY_BUTTON_ID = "router-error-retry";

export function RouterError() {
  const router = useRouter();
  const isLoading = useRouterState({ select: (state) => state.isLoading });

  async function handleRetry() {
    await router.invalidate();
    document.querySelector<HTMLElement>(`#${RETRY_BUTTON_ID}`)?.focus();
  }

  return (
    <Empty className="min-h-[60svh]">
      <EmptyHeader role="alert" className="max-w-lg">
        <TypographyH1>Something went wrong</TypographyH1>
        <EmptyDescription>
          This page couldn&apos;t load. Try again in a moment.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button
            id={RETRY_BUTTON_ID}
            disabled={isLoading}
            focusableWhenDisabled
            onClick={() => void handleRetry()}
            className="data-disabled:opacity-50"
          >
            Try again
          </Button>
          <Link to="/" className={buttonVariants({ variant: "outline" })}>
            Go home
          </Link>
        </div>
      </EmptyContent>
    </Empty>
  );
}

import { Link, useRouter, useRouterState } from "@tanstack/react-router";

import { MessagePage } from "@/components/router-states/message-page";
import { Button, buttonVariants } from "@/components/ui/button";

const RETRY_BUTTON_ID = "router-error-retry";

export function RouterError() {
  const router = useRouter();
  const isLoading = useRouterState({ select: (state) => state.isLoading });

  async function handleRetry() {
    await router.invalidate();
    document.querySelector<HTMLElement>(`#${RETRY_BUTTON_ID}`)?.focus();
  }

  return (
    <MessagePage
      mood="sad"
      title="Something went wrong"
      text="This page couldn’t load. Try again in a moment."
      isAlert
      actions={
        <>
          <Button
            id={RETRY_BUTTON_ID}
            disabled={isLoading}
            focusableWhenDisabled
            onClick={() => void handleRetry()}
            className="data-disabled:opacity-50"
          >
            Try again
          </Button>
          <Link to="/" className={buttonVariants({ variant: "quiet" })}>
            Go home
          </Link>
        </>
      }
    />
  );
}

import { useRouterState } from "@tanstack/react-router";

export function NavigationProgress() {
  const isLoading = useRouterState({ select: (state) => state.isLoading });

  return (
    <output>
      {isLoading ? (
        <span className="fixed inset-x-0 top-0 z-60 h-1 animate-navigation-progress bg-primary motion-reduce:[animation-timing-function:step-start]">
          <span className="sr-only">Loading page</span>
        </span>
      ) : null}
    </output>
  );
}

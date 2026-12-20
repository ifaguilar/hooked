import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";

import { RouterError } from "@/components/router-states/router-error";
import {
  setupGrowingPicture,
  transitionTypes,
} from "@/lib/router/growing-picture";
import { createQueryClient } from "@/lib/tanstack-query/query-client";
import { routeTree } from "@/routeTree.gen";

export function getRouter() {
  const queryClient = createQueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultViewTransition: { types: transitionTypes },
    defaultErrorComponent: RouterError,
  });

  setupRouterSsrQueryIntegration({
    router,
    queryClient,
  });

  setupGrowingPicture(router);

  return router;
}

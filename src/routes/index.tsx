import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, redirect } from "@tanstack/react-router";

import { homeQueries } from "@/features/home/api/queries";
import { HomeSections } from "@/features/home/components/home-sections";
import { HTTP_MOVED_PERMANENTLY } from "@/lib/http/status";

export const Route = createFileRoute("/")({
  beforeLoad: ({ location }) => {
    if ("page" in location.search) {
      throw redirect({ href: "/", statusCode: HTTP_MOVED_PERMANENTLY });
    }
  },
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(homeQueries.page());
  },
  component: HomePage,
});

function HomePage() {
  const { data } = useSuspenseQuery(homeQueries.page());

  return <HomeSections page={data} />;
}

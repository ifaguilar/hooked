import { createFileRoute } from "@tanstack/react-router";

import { PageContainer } from "@/components/layout/page-container";
import { parseTMDBIdParam } from "@/lib/tmdb/utils/parse-tmdb-id-param";

export const Route = createFileRoute("/people/$personId")({
  params: {
    parse: (params) => ({ personId: parseTMDBIdParam(params.personId) }),
    stringify: (params) => ({ personId: String(params.personId) }),
  },
  component: RouteComponent,
});

function RouteComponent() {
  /* TODO: Fetch Person Data */
  return <PageContainer>Hello "/people/$personId"!</PageContainer>;
}

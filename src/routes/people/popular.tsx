import { createFileRoute, redirect } from "@tanstack/react-router";

import { FIRST_PAGE } from "@/config/constants";
import { HTTP_MOVED_PERMANENTLY } from "@/lib/http/status";

export const Route = createFileRoute("/people/popular")({
  beforeLoad: () => {
    throw redirect({
      to: "/people/trending",
      search: { page: FIRST_PAGE },
      statusCode: HTTP_MOVED_PERMANENTLY,
    });
  },
});

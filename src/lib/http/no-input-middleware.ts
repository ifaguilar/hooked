import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { isServerFnRequest } from "@/lib/http/server-fn-request";

export const noInputMiddleware = createMiddleware({ type: "function" }).server(
  ({ next }) => {
    if (isServerFnRequest() && new URL(getRequest().url).search) {
      throw new Error("This request takes no input");
    }

    return next();
  },
);

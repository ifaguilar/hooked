import { getRequest } from "@tanstack/react-start/server";

export function isServerFnRequest(): boolean {
  const base = process.env.TSS_SERVER_FN_BASE;

  return (
    Boolean(base) && new URL(getRequest().url).pathname.startsWith(base ?? "")
  );
}

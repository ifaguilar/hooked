import { getRequest } from "@tanstack/react-start/server";

const incompleteRequests = new WeakSet<Request>();

export function markIncompleteResponse() {
  incompleteRequests.add(getRequest());
}

export function isIncompleteResponse(): boolean {
  return incompleteRequests.has(getRequest());
}

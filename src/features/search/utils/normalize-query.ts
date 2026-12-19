import { MAX_QUERY_LENGTH } from "@/features/search/constants";

const WHITESPACE = /\s+/g;

export function normalizeQuery(query: string): string {
  return query
    .normalize("NFC")
    .toLowerCase()
    .replaceAll(WHITESPACE, " ")
    .trim()
    .slice(0, MAX_QUERY_LENGTH)
    .trim();
}

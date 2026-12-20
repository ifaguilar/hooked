export function formatVoteAverage(vote: number): string {
  return vote.toFixed(1);
}

const TMDB_DATE_YEAR = /^(\d{4})-\d{2}-\d{2}$/;

export function formatMediaYear(
  date: string | null | undefined,
): string | null {
  return date?.match(TMDB_DATE_YEAR)?.[1] ?? null;
}

export function countLabel(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

const TMDB_DATE = /^\d{4}-\d{2}-\d{2}$/;

const LONG_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

const MONTH_AND_DAY_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const NEW_YORK_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/New_York",
});

export function parseTMDBDate(
  date: string | null | undefined,
): Date | undefined {
  if (!date || !TMDB_DATE.test(date)) {
    return undefined;
  }

  const parsed = new Date(`${date}T00:00:00Z`);

  if (Number.isNaN(parsed.getTime())) {
    return undefined;
  }

  return parsed.toISOString().startsWith(date) ? parsed : undefined;
}

export function formatMonthAndDay(date: Date): string {
  return MONTH_AND_DAY_FORMAT.format(date);
}

export function monthsFrom(date: Date, months: number): Date {
  const moved = new Date(date);

  moved.setUTCMonth(moved.getUTCMonth() + months);

  return moved;
}

export function formatLongDate(date: Date): string {
  return LONG_DATE_FORMAT.format(date);
}

export function newYorkDate(now: Date): Date {
  const parts = new Map(
    NEW_YORK_DATE_FORMAT.formatToParts(now).map(({ type, value }) => [
      type,
      value,
    ]),
  );

  return new Date(
    `${parts.get("year")}-${parts.get("month")}-${parts.get("day")}T00:00:00Z`,
  );
}

export function dayAfter(date: Date): string {
  const next = new Date(date);

  next.setUTCDate(next.getUTCDate() + 1);

  const [day = ""] = next.toISOString().split("T");

  return day;
}

export function isUpcoming(
  date: string | null | undefined,
  now: Date,
): boolean {
  const released = parseTMDBDate(date);

  return released !== undefined && released > newYorkDate(now);
}

export function formatReleaseDate(
  date: string | null | undefined,
  now: Date,
): string | undefined {
  const released = parseTMDBDate(date);

  if (!released) {
    return undefined;
  }

  return isUpcoming(date, now)
    ? formatLongDate(released)
    : String(released.getUTCFullYear());
}

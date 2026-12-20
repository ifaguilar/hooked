import type { MediaFact } from "@/features/media/types";
import { MIN_VOTES } from "@/features/media/utils/cards";
import { movieReleaseDate } from "@/features/media/utils/release-date";
import type { MovieDetails, TvShowDetails } from "@/lib/tmdb/types/model";
import {
  formatLongDate,
  isUpcoming,
  parseTMDBDate,
} from "@/lib/tmdb/utils/dates";

const TMDB_LANGUAGE_CODES: Record<string, string> = { cn: "yue" };
const ENDED_STATUSES = new Set(["Ended", "Canceled"]);

const LANGUAGE_NAMES = new Intl.DisplayNames("en", { type: "language" });
const COUNT_FORMAT = new Intl.NumberFormat("en-US");
const MONEY_FORMAT = new Intl.NumberFormat("en-US", {
  notation: "compact",
  compactDisplay: "long",
  maximumSignificantDigits: 3,
});

function languageTag(code: string): string {
  return TMDB_LANGUAGE_CODES[code] ?? code;
}

function formatLanguage(code: string): string {
  try {
    return LANGUAGE_NAMES.of(languageTag(code)) ?? code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

function dateFact(label: string, value: string | null | undefined): MediaFact {
  const date = parseTMDBDate(value);

  return { label, text: date && formatLongDate(date) };
}

function peopleFact(
  labels: { one: string; many: string },
  people: { id: number; name: string }[],
): MediaFact {
  const unique = [
    ...new Map(people.map(({ id, name }) => [id, { id, name }])).values(),
  ];

  return {
    label: unique.length > 1 ? labels.many : labels.one,
    people: unique,
  };
}

function countFact(label: string, count: number, minimum = 1): MediaFact {
  return {
    label,
    text: count >= minimum ? COUNT_FORMAT.format(count) : undefined,
  };
}

function moneyFact(label: string, amount: number): MediaFact {
  return {
    label,
    text: amount > 0 ? `$${MONEY_FORMAT.format(amount)}` : undefined,
  };
}

function originalFacts(
  language: string,
  title: string,
  originalTitle: string,
): MediaFact[] {
  return [
    {
      label: "Language",
      text: language === "en" ? undefined : formatLanguage(language),
    },
    {
      label: "Original title",
      text: originalTitle === title ? undefined : originalTitle,
      language: languageTag(language),
    },
  ];
}

function withContent(facts: MediaFact[]): MediaFact[] {
  return facts.filter(({ text, people }) => text || people?.length);
}

export function hasEnded({ status }: TvShowDetails): boolean {
  return ENDED_STATUSES.has(status);
}

export function toMovieFacts(movie: MovieDetails, now: Date): MediaFact[] {
  const { date, upcoming } = movieReleaseDate(movie, now);

  return withContent([
    peopleFact(
      { one: "Director", many: "Directors" },
      movie.credits.crew.filter(({ job }) => job === "Director"),
    ),
    dateFact(upcoming ? "Releases" : "Released", date),
    { label: "Studio", text: movie.production_companies[0]?.name },
    countFact("Votes", movie.vote_count, MIN_VOTES),
    moneyFact("Budget", movie.budget),
    moneyFact("Box office", movie.revenue),
    ...originalFacts(
      movie.original_language,
      movie.title,
      movie.original_title,
    ),
  ]);
}

export function toTvShowFacts(tvShow: TvShowDetails, now: Date): MediaFact[] {
  return withContent([
    peopleFact({ one: "Created by", many: "Created by" }, tvShow.created_by),
    dateFact(
      isUpcoming(tvShow.first_air_date, now) ? "First airs" : "First aired",
      tvShow.first_air_date,
    ),
    dateFact("Last aired", hasEnded(tvShow) ? tvShow.last_air_date : undefined),
    { label: "Network", text: tvShow.networks[0]?.name },
    countFact("Episodes", tvShow.number_of_episodes),
    countFact("Votes", tvShow.vote_count, MIN_VOTES),
    ...originalFacts(
      tvShow.original_language,
      tvShow.name,
      tvShow.original_name,
    ),
  ]);
}

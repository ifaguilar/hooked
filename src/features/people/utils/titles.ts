import type { MediaCardItem } from "@/features/media/types";
import type {
  MediaType,
  PersonCastCredit,
  PersonCredit,
} from "@/lib/tmdb/types/model";
import { isUpcoming, parseTMDBDate } from "@/lib/tmdb/utils/dates";
import { formatMediaYear } from "@/utils/format";

export const ACTING_DEPARTMENT = "Acting";
export const CREATOR_JOB = "Creator";
export const DIRECTOR_JOBS = new Set([
  "Director",
  "Series Director",
  "Co-Director",
]);
export const WRITER_JOBS = new Set([
  "Writer",
  "Co-Writer",
  "Screenplay",
  "Story",
  "Original Story",
  "Teleplay",
]);

const THANKS_JOB = "Thanks";
const MAX_ROLES = 2;

const DOCUMENTARY_GENRE_ID = 99;
const NEWS_GENRE_ID = 10763;
const REALITY_GENRE_ID = 10764;
const TALK_GENRE_ID = 10767;
const APPEARANCE_GENRES = new Set([
  DOCUMENTARY_GENRE_ID,
  NEWS_GENRE_ID,
  REALITY_GENRE_ID,
  TALK_GENRE_ID,
]);
const APPEARANCE_ROLE =
  /^(?:self|himself|herself|themselves|narrator)\b|\barchive footage\b/i;
const UNCREDITED = /\(uncredited\)/i;
const NOTES_IN_BRACKETS = /\([^)]*\)/g;

export type TitlePart = {
  isActing: boolean;
  department: string;
  role: string;
  episodes: number;
  order?: number;
};

export type PersonTitle = {
  type: MediaType;
  id: number;
  title: string;
  date: string;
  votes: number;
  posterPath?: string;
  backdropPath?: string;
  isAppearance: boolean;
  parts: TitlePart[];
};

function isCastCredit(credit: PersonCredit): credit is PersonCastCredit {
  return !("job" in credit);
}

function hasNamedRole(role: string): boolean {
  return role.replaceAll(NOTES_IN_BRACKETS, "").trim() !== "";
}

function isAppearance(credit: PersonCredit): boolean {
  if (!isCastCredit(credit)) {
    return false;
  }

  const role = credit.character ?? "";

  return (
    APPEARANCE_ROLE.test(role) ||
    (!hasNamedRole(role) &&
      Boolean(credit.genre_ids?.some((id) => APPEARANCE_GENRES.has(id))))
  );
}

function toPart(credit: PersonCredit): TitlePart {
  const episodes = credit.media_type === "tv" ? (credit.episode_count ?? 0) : 0;

  if (!isCastCredit(credit)) {
    return {
      isActing: false,
      department: credit.department,
      role: credit.job,
      episodes,
    };
  }

  const role = (credit.character ?? "").trim();

  return {
    isActing: true,
    department: ACTING_DEPARTMENT,
    role: hasNamedRole(role) ? role : "",
    episodes,
    order: credit.order,
  };
}

function titleDate(credits: PersonCredit[], birthday: string | null): string {
  const [credit] = credits;

  if (!credit) {
    return "";
  }

  if (credit.media_type === "movie") {
    return parseTMDBDate(credit.release_date)
      ? (credit.release_date ?? "")
      : "";
  }

  const [ownDate] = credits
    .flatMap((item) =>
      item.media_type === "tv" && parseTMDBDate(item.first_credit_air_date)
        ? [item.first_credit_air_date ?? ""]
        : [],
    )
    .toSorted();

  if (ownDate) {
    return ownDate;
  }

  const showDate = credit.first_air_date ?? "";
  const isBeforeBirth = birthday !== null && showDate < birthday;

  return parseTMDBDate(showDate) && !isBeforeBirth ? showDate : "";
}

function toTitle(
  credits: [PersonCredit, ...PersonCredit[]],
  birthday: string | null,
): PersonTitle {
  const [credit] = credits;
  const work = credits.filter((item) => !isAppearance(item));
  const shown = work.length > 0 ? work : credits;

  return {
    type: credit.media_type,
    id: credit.id,
    title: credit.media_type === "movie" ? credit.title : credit.name,
    date: titleDate(shown, birthday),
    votes: credit.vote_count ?? 0,
    posterPath: credit.poster_path ?? undefined,
    backdropPath: credit.backdrop_path ?? undefined,
    isAppearance: work.length === 0,
    parts: shown.map(toPart),
  };
}

export function toTitles(
  credits: PersonCredit[],
  birthday: string | null,
): PersonTitle[] {
  const groups = new Map<string, [PersonCredit, ...PersonCredit[]]>();

  for (const credit of credits) {
    if (credit.adult || (!isCastCredit(credit) && credit.job === THANKS_JOB)) {
      continue;
    }

    const key = `${credit.media_type}-${credit.id}`;
    const group = groups.get(key);

    if (group) {
      group.push(credit);
    } else {
      groups.set(key, [credit]);
    }
  }

  return [...groups.values()].map((group) => toTitle(group, birthday));
}

function roleRank(part: TitlePart, mainDepartment: string): number {
  const ranks = [
    part.department === mainDepartment && !UNCREDITED.test(part.role),
    part.role === CREATOR_JOB,
    DIRECTOR_JOBS.has(part.role),
    WRITER_JOBS.has(part.role),
    part.isActing && !UNCREDITED.test(part.role),
    !part.isActing,
  ];
  const rank = ranks.indexOf(true);

  return rank === -1 ? ranks.length : rank;
}

function rolesText(parts: TitlePart[], mainDepartment: string): string {
  const roles = parts
    .filter((part) => part.role)
    .toSorted(
      (a, b) =>
        roleRank(a, mainDepartment) - roleRank(b, mainDepartment) ||
        b.episodes - a.episodes,
    )
    .map((part) => part.role);

  return [...new Set(roles)].slice(0, MAX_ROLES).join(", ");
}

export function toTitleCard(
  { type, id, title, date, posterPath, parts }: PersonTitle,
  mainDepartment: string,
  now: Date,
): MediaCardItem {
  const when = isUpcoming(date, now) ? "upcoming" : formatMediaYear(date);
  const note = [rolesText(parts, mainDepartment), when]
    .filter(Boolean)
    .join(", ");

  return {
    type,
    id,
    title,
    posterPath,
    note: note ? note.charAt(0).toUpperCase() + note.slice(1) : undefined,
  };
}

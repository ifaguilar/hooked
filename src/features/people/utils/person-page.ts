import type { MediaCardItem } from "@/features/media/types";
import type {
  FilmographyCredit,
  FilmographyDepartment,
  PersonPage,
} from "@/features/people/types";
import type {
  PersonCastCredit,
  PersonCredit,
  PersonDetails,
} from "@/lib/tmdb/types/model";

export const KNOWN_FOR_COUNT = 10;

const ACTING_DEPARTMENT = "Acting";
const APPEARANCES_DEPARTMENT = "Appearances";
const TALK_GENRE_ID = 10767;
const NEWS_GENRE_ID = 10763;
const EXCLUDED_KNOWN_FOR_GENRES = new Set([TALK_GENRE_ID, NEWS_GENRE_ID]);
const SELF_CHARACTER =
  /^(?:self|himself|herself|themselves)\b|\barchive footage\b/i;
const THANKS_JOB = "Thanks";
const TMDB_DATE = /^\d{4}-\d{2}-\d{2}$/;
const HTTP_URL = /^https?:\/\//i;
const LINE_BREAKS = /\n+/;

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

function parseDate(date: string | null | undefined): Date | undefined {
  if (!date || !TMDB_DATE.test(date)) {
    return undefined;
  }

  const parsed = new Date(`${date}T00:00:00Z`);

  if (Number.isNaN(parsed.getTime())) {
    return undefined;
  }

  return parsed.toISOString().startsWith(date) ? parsed : undefined;
}

function formatDate(date: Date): string {
  return DATE_FORMAT.format(date);
}

function ageOn(birth: Date, on: Date): number {
  const years = on.getUTCFullYear() - birth.getUTCFullYear();
  const monthDifference = on.getUTCMonth() - birth.getUTCMonth();
  const beforeBirthday =
    monthDifference < 0 ||
    (monthDifference === 0 && on.getUTCDate() < birth.getUTCDate());

  return beforeBirthday ? years - 1 : years;
}

function isCastCredit(credit: PersonCredit): credit is PersonCastCredit {
  return !("job" in credit);
}

function creditKey(credit: PersonCredit): string {
  return `${credit.media_type}-${credit.id}`;
}

function creditTitle(credit: PersonCredit): string {
  return credit.media_type === "movie" ? credit.title : credit.name;
}

function creditDate(credit: PersonCredit): string {
  return (
    (credit.media_type === "movie"
      ? credit.release_date
      : credit.first_air_date) ?? ""
  );
}

function creditRole(credit: PersonCredit): string {
  return isCastCredit(credit) ? (credit.character ?? "").trim() : credit.job;
}

function creditDepartment(credit: PersonCredit): string {
  if (!isCastCredit(credit)) {
    return credit.department;
  }

  return SELF_CHARACTER.test(credit.character ?? "")
    ? APPEARANCES_DEPARTMENT
    : ACTING_DEPARTMENT;
}

function isKnownForCandidate(credit: PersonCredit): boolean {
  if (!credit.poster_path) {
    return false;
  }

  if (credit.genre_ids.some((id) => EXCLUDED_KNOWN_FOR_GENRES.has(id))) {
    return false;
  }

  return isCastCredit(credit)
    ? !SELF_CHARACTER.test(credit.character ?? "")
    : credit.job !== THANKS_JOB;
}

function toMediaCardItem(credit: PersonCredit): MediaCardItem {
  if (credit.media_type === "movie") {
    return {
      type: "movie",
      media: {
        id: credit.id,
        title: credit.title,
        release_date: credit.release_date ?? "",
        poster_path: credit.poster_path ?? undefined,
        vote_average: credit.vote_average,
      },
    };
  }

  return {
    type: "tv",
    media: {
      id: credit.id,
      name: credit.name,
      first_air_date: credit.first_air_date ?? "",
      poster_path: credit.poster_path ?? "",
      vote_average: credit.vote_average,
    },
  };
}

function byVoteCount(a: PersonCredit, b: PersonCredit): number {
  return b.vote_count - a.vote_count;
}

export function knownFor(
  credits: PersonCredit[],
  department: string,
): MediaCardItem[] {
  const candidates = credits.filter(isKnownForCandidate);
  const main = candidates
    .filter((credit) => creditDepartment(credit) === department)
    .toSorted(byVoteCount);
  const rest = candidates
    .filter((credit) => creditDepartment(credit) !== department)
    .toSorted(byVoteCount);
  const seen = new Set<string>();
  const picked: MediaCardItem[] = [];

  for (const credit of [...main, ...rest]) {
    if (picked.length === KNOWN_FOR_COUNT) {
      break;
    }

    const key = creditKey(credit);

    if (!seen.has(key)) {
      seen.add(key);
      picked.push(toMediaCardItem(credit));
    }
  }

  return picked;
}

type FilmographyRow = { credit: FilmographyCredit; date: string };

function compareRows(a: FilmographyRow, b: FilmographyRow): number {
  if (!a.date || !b.date) {
    return Number(Boolean(a.date)) - Number(Boolean(b.date));
  }

  return b.date.localeCompare(a.date);
}

function departmentCredits(credits: PersonCredit[]): FilmographyCredit[] {
  const rows = new Map<string, FilmographyRow>();

  for (const credit of credits) {
    const key = creditKey(credit);
    const role = creditRole(credit);
    const episodes =
      credit.media_type === "tv" ? (credit.episode_count ?? 0) : 0;
    const row = rows.get(key);

    if (row) {
      if (role && !row.credit.roles.includes(role)) {
        row.credit.roles.push(role);
      }

      if (episodes > 0) {
        row.credit.episodeCount = (row.credit.episodeCount ?? 0) + episodes;
      }

      continue;
    }

    const date = creditDate(credit);

    rows.set(key, {
      date,
      credit: {
        mediaType: credit.media_type,
        id: credit.id,
        title: creditTitle(credit),
        year: parseDate(date)?.getUTCFullYear().toString(),
        roles: role ? [role] : [],
        episodeCount: episodes > 0 ? episodes : undefined,
      },
    });
  }

  return [...rows.values()].toSorted(compareRows).map((row) => row.credit);
}

export function filmography(
  credits: PersonCredit[],
  mainDepartment: string,
): FilmographyDepartment[] {
  const byDepartment = new Map<string, PersonCredit[]>();

  for (const credit of credits) {
    const department = creditDepartment(credit);
    const group = byDepartment.get(department);

    if (group) {
      group.push(credit);
    } else {
      byDepartment.set(department, [credit]);
    }
  }

  const departments: FilmographyDepartment[] = [...byDepartment]
    .map(([department, group]) => ({
      department,
      open: false,
      credits: departmentCredits(group),
    }))
    .toSorted((a, b) => {
      if (a.department === mainDepartment) {
        return -1;
      }

      if (b.department === mainDepartment) {
        return 1;
      }

      if (a.department === APPEARANCES_DEPARTMENT) {
        return 1;
      }

      if (b.department === APPEARANCES_DEPARTMENT) {
        return -1;
      }

      return b.credits.length - a.credits.length;
    });

  if (departments[0]) {
    departments[0].open = true;
  }

  return departments;
}

function birthAndDeath(
  details: PersonDetails,
  today: Date,
): Pick<PersonPage, "born" | "died"> {
  const birth = parseDate(details.birthday);
  const death = parseDate(details.deathday);
  const place = details.place_of_birth?.trim() || undefined;

  const born =
    birth || place
      ? {
          date: birth ? formatDate(birth) : "",
          age: birth && !death ? ageOn(birth, today) : undefined,
          place,
        }
      : undefined;

  const died = death
    ? { date: formatDate(death), age: birth ? ageOn(birth, death) : undefined }
    : undefined;

  return { born, died };
}

export function toPersonPage(details: PersonDetails, today: Date): PersonPage {
  const credits: PersonCredit[] = [
    ...details.combined_credits.cast,
    ...details.combined_credits.crew,
  ].filter((credit) => !credit.adult);
  const department = details.known_for_department || ACTING_DEPARTMENT;

  return {
    id: details.id,
    name: details.name,
    profilePath: details.profile_path ?? undefined,
    department,
    ...birthAndDeath(details, today),
    biography: details.biography
      .split(LINE_BREAKS)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    imdbUrl: details.imdb_id
      ? `https://www.imdb.com/name/${details.imdb_id}/`
      : undefined,
    homepage:
      details.homepage && HTTP_URL.test(details.homepage)
        ? details.homepage
        : undefined,
    knownFor: knownFor(credits, department),
    filmography: filmography(credits, department),
  };
}

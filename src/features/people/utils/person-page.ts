import type { MediaFact } from "@/features/media/types";
import type {
  BestKnownTitle,
  FilmographyGroup,
  PersonPage,
} from "@/features/people/types";
import { bestKnownFor } from "@/features/people/utils/best-known-for";
import {
  ACTING_DEPARTMENT,
  toTitleCard,
  toTitles,
} from "@/features/people/utils/titles";
import type { PersonTitle } from "@/features/people/utils/titles";
import type { PersonDetails } from "@/lib/tmdb/types/model";
import { formatLongDate, parseTMDBDate } from "@/lib/tmdb/utils/dates";

const MAX_PHOTOS = 10;
const MIN_PHOTO_WIDTH = 1000;
const LINE_BREAKS = /\n+/;

function ageOn(birth: Date, on: Date): number {
  const years = on.getUTCFullYear() - birth.getUTCFullYear();
  const monthDifference = on.getUTCMonth() - birth.getUTCMonth();
  const beforeBirthday =
    monthDifference < 0 ||
    (monthDifference === 0 && on.getUTCDate() < birth.getUTCDate());

  return beforeBirthday ? years - 1 : years;
}

function toFacts(
  details: PersonDetails,
  hasBiography: boolean,
  now: Date,
): MediaFact[] {
  const birth = parseTMDBDate(details.birthday);
  const death = parseTMDBDate(details.deathday);
  const age = birth && !death ? ` (age ${ageOn(birth, now)})` : "";
  const ageAtDeath = birth && death ? ` (aged ${ageOn(birth, death)})` : "";

  return [
    { label: "Born", text: birth && `${formatLongDate(birth)}${age}` },
    { label: "Died", text: death && `${formatLongDate(death)}${ageAtDeath}` },
    { label: "From", text: details.place_of_birth?.trim() },
    {
      label: "Known for",
      text: hasBiography ? undefined : details.known_for_department,
    },
  ].filter(({ text }) => text);
}

function newestFirst(a: PersonTitle, b: PersonTitle): number {
  return b.date.localeCompare(a.date);
}

function toFilmography(
  titles: PersonTitle[],
  department: string,
  now: Date,
): FilmographyGroup[] {
  const sorted = titles.toSorted(newestFirst);
  const work = sorted.filter((title) => !title.isAppearance);
  const groups = [
    {
      id: "movies" as const,
      label: "Movies",
      titles: work.filter(({ type }) => type === "movie"),
    },
    {
      id: "tv-shows" as const,
      label: "TV shows",
      titles: work.filter(({ type }) => type === "tv"),
    },
    {
      id: "appearances" as const,
      label: "Appearances",
      titles: sorted.filter((title) => title.isAppearance),
    },
  ];

  return groups
    .filter((group) => group.titles.length > 0)
    .map((group) => ({
      id: group.id,
      label: group.label,
      titles: group.titles.map((title) => toTitleCard(title, department, now)),
    }));
}

function toBestKnownTitle(
  title: PersonTitle & { backdropPath: string },
  department: string,
  now: Date,
): BestKnownTitle {
  const { type, id, title: name, note } = toTitleCard(title, department, now);

  return { type, id, title: name, note, backdropPath: title.backdropPath };
}

function toPhotos({ images, profile_path }: PersonDetails): string[] {
  return images.profiles
    .filter(
      ({ width, file_path }) =>
        width >= MIN_PHOTO_WIDTH && file_path !== profile_path,
    )
    .slice(0, MAX_PHOTOS)
    .map(({ file_path }) => file_path);
}

export function toPersonPage(details: PersonDetails, now: Date): PersonPage {
  const department = details.known_for_department || ACTING_DEPARTMENT;
  const titles = toTitles(
    [...details.combined_credits.cast, ...details.combined_credits.crew],
    details.birthday,
  );
  const biography = details.biography
    .split(LINE_BREAKS)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return {
    id: details.id,
    name: details.name,
    department,
    profilePath: details.profile_path ?? undefined,
    biography,
    facts: toFacts(details, biography.length > 0, now),
    bestKnownFor: bestKnownFor(titles, department).map((title) =>
      toBestKnownTitle(title, department, now),
    ),
    photos: toPhotos(details),
    filmography: toFilmography(titles, department, now),
  };
}

import { MIN_VOTES } from "@/features/media/utils/cards";
import {
  ACTING_DEPARTMENT,
  CREATOR_JOB,
  DIRECTOR_JOBS,
  WRITER_JOBS,
} from "@/features/people/utils/titles";
import type { PersonTitle, TitlePart } from "@/features/people/utils/titles";

const BEST_KNOWN_COUNT = 5;
const DIRECTING_DEPARTMENT = "Directing";
const TV_WEIGHT = 3;
const REGULAR_EPISODES = 10;
const DEFAULT_CAST_ORDER = 9;

function isKeyJob({ department, role }: TitlePart, mainDepartment: string) {
  return (
    role === CREATOR_JOB ||
    DIRECTOR_JOBS.has(role) ||
    WRITER_JOBS.has(role) ||
    (department === mainDepartment && mainDepartment !== DIRECTING_DEPARTMENT)
  );
}

function tvWeight(episodes: number): number {
  const share = episodes / (episodes + REGULAR_EPISODES);

  return TV_WEIGHT * share * share;
}

function actingWeight({ type, parts }: PersonTitle): number {
  const acting = parts.filter((part) => part.isActing);

  if (acting.length === 0) {
    return 0;
  }

  if (type === "tv") {
    return tvWeight(acting.reduce((sum, part) => sum + part.episodes, 0));
  }

  return Math.max(
    ...acting.map(({ order = DEFAULT_CAST_ORDER }) => 1 / (order + 1)),
  );
}

function jobWeight(type: PersonTitle["type"], part: TitlePart): number {
  if (type === "movie") {
    return 1;
  }

  return part.role === CREATOR_JOB ? TV_WEIGHT : tvWeight(part.episodes);
}

function score(title: PersonTitle, mainDepartment: string): number {
  const jobs = title.parts
    .filter((part) => !part.isActing && isKeyJob(part, mainDepartment))
    .map((part) => jobWeight(title.type, part));

  return title.votes * Math.max(actingWeight(title), ...jobs);
}

export function bestKnownFor(
  titles: PersonTitle[],
  mainDepartment = ACTING_DEPARTMENT,
): (PersonTitle & { backdropPath: string })[] {
  const ranked = titles
    .flatMap(({ backdropPath, ...title }) =>
      backdropPath && !title.isAppearance && title.votes >= MIN_VOTES
        ? [{ ...title, backdropPath }]
        : [],
    )
    .map((title) => ({ title, score: score(title, mainDepartment) }))
    .filter((item) => item.score > 0)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, BEST_KNOWN_COUNT)
    .map(({ title }) => title);

  return ranked.length === BEST_KNOWN_COUNT ? ranked : [];
}

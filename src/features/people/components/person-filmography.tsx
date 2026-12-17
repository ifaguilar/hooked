import { Link } from "@tanstack/react-router";

import type {
  FilmographyCredit,
  FilmographyDepartment,
} from "@/features/people/types";

type PersonFilmographyProps = {
  departments: FilmographyDepartment[];
};

export function PersonFilmography({ departments }: PersonFilmographyProps) {
  return (
    <div className="flex flex-col gap-4">
      {departments.map(({ department, open, credits }) => (
        <details
          key={department}
          open={open}
          className="rounded-2xl border border-border/20 bg-card/50"
        >
          <summary className="cursor-pointer rounded-2xl p-5 font-semibold">
            {department}{" "}
            <span className="font-normal text-muted-foreground">
              ({credits.length})
            </span>
          </summary>

          <ul className="flex flex-col divide-y divide-border/50 px-5 pb-3">
            {credits.map((credit) => (
              <FilmographyRow
                key={`${credit.mediaType}-${credit.id}`}
                credit={credit}
              />
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

function FilmographyRow({ credit }: { credit: FilmographyCredit }) {
  const details = [
    credit.roles.join(", "),
    credit.episodeCount
      ? `${credit.episodeCount} episode${credit.episodeCount === 1 ? "" : "s"}`
      : "",
  ].filter(Boolean);

  return (
    <li className="flex items-baseline gap-4 py-2 text-sm">
      <span className="w-10 shrink-0 text-muted-foreground tabular-nums">
        {credit.year ?? "—"}
      </span>
      <span className="min-w-0">
        {credit.mediaType === "movie" ? (
          <Link
            to="/movies/$movieId"
            params={{ movieId: credit.id }}
            className="font-semibold hover:text-primary"
          >
            {credit.title}
          </Link>
        ) : (
          <Link
            to="/tv-shows/$tvShowId"
            params={{ tvShowId: credit.id }}
            className="font-semibold hover:text-primary"
          >
            {credit.title}
          </Link>
        )}
        {details.length > 0 ? (
          <span className="text-muted-foreground">
            {" · "}
            {details.join(" · ")}
          </span>
        ) : null}
      </span>
    </li>
  );
}

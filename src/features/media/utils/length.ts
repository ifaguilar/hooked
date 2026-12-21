import { MINUTES_PER_HOUR } from "@/config/constants";
import { countLabel } from "@/utils/format";

export function movieLength(
  runtime: number | null | undefined,
): string | undefined {
  if (!runtime) {
    return undefined;
  }

  const hours = Math.floor(runtime / MINUTES_PER_HOUR);
  const minutes = runtime % MINUTES_PER_HOUR;

  return [hours && `${hours}h`, minutes && `${minutes}m`]
    .filter(Boolean)
    .join(" ");
}

export function tvShowLength(seasons: number | undefined): string | undefined {
  return seasons ? countLabel(seasons, "season") : undefined;
}

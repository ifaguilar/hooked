import { linkOptions } from "@tanstack/react-router";

import type { MediaCardItem } from "@/features/media/types";

export function mediaLink({ type, id }: Pick<MediaCardItem, "type" | "id">) {
  return type === "tv"
    ? linkOptions({ to: "/tv-shows/$tvShowId", params: { tvShowId: id } })
    : linkOptions({ to: "/movies/$movieId", params: { movieId: id } });
}

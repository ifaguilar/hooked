import { createServerFn } from "@tanstack/react-start";

import { fetchTrendingTitles } from "@/features/media/api/trending";
import type { MediaListItem } from "@/features/media/types";
import {
  pickTrendingTitles,
  toTrendingListItem,
} from "@/features/media/utils/trending-titles";
import { noInputMiddleware } from "@/lib/http/no-input-middleware";

export const getTrendingTitles = createServerFn()
  .middleware([noInputMiddleware])
  .handler(async (): Promise<MediaListItem[]> =>
    pickTrendingTitles(await fetchTrendingTitles()).map(toTrendingListItem),
  );

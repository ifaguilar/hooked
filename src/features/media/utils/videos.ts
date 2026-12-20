import type { MediaVideo } from "@/features/media/types";
import type { VideoResult } from "@/lib/tmdb/types/model";

const MAX_VIDEOS = 5;
const TRAILER = "Trailer";
const KIND_LABELS: Partial<Record<string, string>> = {
  "Behind the Scenes": "Behind the scenes",
};

const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatMonth(date: string): string | undefined {
  const published = new Date(date);

  return Number.isNaN(published.getTime())
    ? undefined
    : MONTH_FORMAT.format(published);
}

function pick(videos: VideoResult[], type: string): VideoResult[] {
  return videos.filter((video) => video.type === type);
}

export function toVideos(videos: VideoResult[], title: string): MediaVideo[] {
  const newestFirst = videos
    .filter((video) => video.site === "YouTube")
    .toSorted((a, b) => b.published_at.localeCompare(a.published_at));
  const official = newestFirst.filter((video) => video.official);

  const officialTrailers = pick(official, TRAILER);

  return [
    ...(officialTrailers.length > 0
      ? officialTrailers
      : pick(newestFirst, TRAILER)),
    ...pick(official, "Behind the Scenes"),
    ...pick(official, "Featurette"),
  ]
    .slice(0, MAX_VIDEOS)
    .map(({ id, key, name, type, published_at }) => ({
      id,
      key,
      name: name.replace(`${title} - `, ""),
      detail: [KIND_LABELS[type] ?? type, formatMonth(published_at)]
        .filter(Boolean)
        .join(", "),
      isTrailer: type === TRAILER,
    }));
}

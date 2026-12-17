import type { MediaType } from "@/lib/tmdb/types/model";

export type SearchResult = {
  type: MediaType | "person";
  id: number;
  title: string;
  detail?: string;
  imagePath?: string;
};

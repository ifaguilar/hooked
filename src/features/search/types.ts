import type { MediaType } from "@/lib/tmdb/types/model";

export type SearchResult = {
  type: MediaType | "person";
  id: number;
  title: string;
  rating?: string;
  year?: string;
  note?: string;
  imagePath?: string;
  widePath?: string;
};

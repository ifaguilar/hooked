import type {
  MediaCardItem,
  MediaFact,
  MediaSuggestions,
} from "@/features/media/types";

export type PersonCardItem = {
  id: number;
  name: string;
  profilePath?: string;
  knownFor?: string;
};

export type BestKnownTitle = MediaCardItem & {
  backdropPath: string;
};

export type FilmographyGroup = {
  id: "movies" | "tv-shows" | "appearances";
  label: string;
  titles: MediaCardItem[];
};

export type PersonPage = {
  id: number;
  name: string;
  department: string;
  profilePath?: string;
  biography: string[];
  facts: MediaFact[];
  bestKnownFor: BestKnownTitle[];
  photos: string[];
  filmography: FilmographyGroup[];
  suggestions?: MediaSuggestions;
};

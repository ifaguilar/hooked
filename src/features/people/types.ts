import type { MediaCardItem } from "@/features/media/types";
import type { MediaType } from "@/lib/tmdb/types/model";

export type PersonCardItem = {
  id: number;
  name: string;
  profilePath?: string;
  knownFor?: string;
};

export type FilmographyCredit = {
  mediaType: MediaType;
  id: number;
  title: string;
  year?: string;
  roles: string[];
  episodeCount?: number;
};

export type FilmographyDepartment = {
  department: string;
  open: boolean;
  credits: FilmographyCredit[];
};

export type PersonPage = {
  id: number;
  name: string;
  profilePath?: string;
  department: string;
  born?: { date: string; age?: number; place?: string };
  died?: { date: string; age?: number };
  biography: string[];
  imdbUrl?: string;
  homepage?: string;
  knownFor: MediaCardItem[];
  filmography: FilmographyDepartment[];
};

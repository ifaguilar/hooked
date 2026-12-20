import type { MediaType } from "@/lib/tmdb/types/model";

export type MediaCardItem = {
  type: MediaType;
  id: number;
  title: string;
  posterPath?: string;
  rating?: string;
  date?: string;
};

export type MediaListItem = MediaCardItem & {
  backdropPath?: string;
  genre?: string;
  overview?: string;
};

export type MediaPageCastMember = {
  creditId: string;
  personId: number;
  name: string;
  character: string;
  profilePath?: string;
};

export type MediaPageTrailer = {
  id: string;
  key: string;
  name: string;
};

export type MediaPage = {
  type: MediaType;
  title: string;
  year?: string;
  rating: string;
  length?: string;
  tagline?: string;
  overview: string;
  genres: string[];
  backdropPath?: string;
  posterPath?: string;
  status?: string;
  language: string;
  votes: string;
  homepage?: string;
  cast: MediaPageCastMember[];
  trailers: MediaPageTrailer[];
  similar: MediaCardItem[];
};

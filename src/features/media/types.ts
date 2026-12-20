import type { MediaType, TrendingResult } from "@/lib/tmdb/types/model";

export type TrendingTitle = Exclude<TrendingResult, { media_type: "person" }>;

export type MediaCardItem = {
  type: MediaType;
  id: number;
  title: string;
  posterPath?: string;
  rating?: string;
  date?: string;
  note?: string;
};

export type MediaListItem = MediaCardItem & {
  backdropPath?: string;
  genre?: string;
  length?: string;
};

export type MediaPageCastMember = {
  creditId: string;
  personId: number;
  name: string;
  character: string;
  profilePath?: string;
};

export type MediaFact = {
  label: string;
  text?: string;
  language?: string;
  people?: { id: number; name: string }[];
};

export type MediaLogo = {
  path: string;
  ratio: number;
};

export type MediaVideo = {
  id: string;
  key: string;
  name: string;
  detail: string;
  isTrailer: boolean;
};

export type MediaSeason = {
  id: number;
  name: string;
  detail: string;
  rating?: string;
  story?: string;
  posterPath?: string;
};

export type CollectionPart = {
  id: number;
  title: string;
  year?: string;
  backdropPath?: string;
};

export type MediaCollection = {
  title: string;
  parts: CollectionPart[];
};

export type MediaSuggestions = {
  title: string;
  items: MediaCardItem[];
};

export type MediaPage = {
  type: MediaType;
  id: number;
  title: string;
  year?: string;
  rating?: string;
  length?: string;
  tagline?: string;
  overview?: string;
  genres: string[];
  picturePath?: string;
  posterPath?: string;
  logo?: MediaLogo;
  hasServices: boolean;
  facts: MediaFact[];
  seasons: MediaSeason[];
  cast: MediaPageCastMember[];
  videos: MediaVideo[];
  scenes: string[];
  collection?: MediaCollection;
  suggestions: MediaSuggestions;
};

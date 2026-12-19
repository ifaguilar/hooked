import type { MediaType, Movie, TvShow } from "@/lib/tmdb/types/model";

export type MediaItem =
  | { type: "movie"; media: Movie }
  | { type: "tv"; media: TvShow };

export type MediaCardItem =
  | {
      type: "movie";
      media: Pick<
        Movie,
        "id" | "title" | "release_date" | "poster_path" | "vote_average"
      >;
    }
  | {
      type: "tv";
      media: Pick<
        TvShow,
        "id" | "name" | "first_air_date" | "poster_path" | "vote_average"
      >;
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

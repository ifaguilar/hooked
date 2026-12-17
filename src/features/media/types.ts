import type { Movie, TvShow } from "@/lib/tmdb/types/model";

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

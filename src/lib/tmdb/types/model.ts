export type Dates = {
  maximum: string;
  minimum: string;
};

export type OriginalLanguage =
  | "en"
  | "es"
  | "it"
  | "ja"
  | "ko"
  | "fr"
  | "ru"
  | "zh";

export type KnownForDepartment = string;

export type MediaType = "movie" | "tv";

export type Movie = {
  adult: boolean;
  backdrop_path: string | undefined;
  genre_ids: number[];
  id: number;
  original_language: OriginalLanguage;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | undefined;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type TvShow = {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  origin_country: string[];
  original_language: OriginalLanguage;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string;
  first_air_date: string;
  name: string;
  vote_average: number;
  vote_count: number;
};

export type KnownFor = {
  adult: boolean;
  backdrop_path: null | string;
  id: number;
  name?: string;
  original_name?: string;
  overview: string;
  poster_path: string;
  media_type: MediaType;
  original_language: OriginalLanguage;
  genre_ids: number[];
  popularity: number;
  first_air_date?: string;
  vote_average: number;
  vote_count: number;
  origin_country?: string[];
  title?: string;
  original_title?: string;
  release_date?: string;
  video?: boolean;
};

export type Person = {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: KnownForDepartment;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string;
  known_for: KnownFor[];
};

// ── Detail models ─────────────────────────────────────────────────────────────
export type Genre = {
  id: number;
  name: string;
};

export type ProductionCompany = {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
};

export type CastMember = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
};

export type VideoResult = {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
  published_at: string;
};

export type MovieDetails = {
  genres: Genre[];
  runtime: number | null;
  status: string;
  tagline: string;
  homepage: string;
  production_companies: ProductionCompany[];
  credits: {
    cast: CastMember[];
  };
  videos: {
    results: VideoResult[];
  };
  similar: {
    results: Movie[];
  };
} & Movie;

export type TvShowDetails = {
  genres: Genre[];
  episode_run_time: number[];
  number_of_seasons: number;
  number_of_episodes: number;
  status: string;
  tagline: string;
  homepage: string;
  production_companies: ProductionCompany[];
  credits: {
    cast: CastMember[];
  };
  videos: {
    results: VideoResult[];
  };
  similar: {
    results: TvShow[];
  };
} & TvShow;

type PersonCreditBase = {
  adult: boolean;
  id: number;
  genre_ids: number[];
  poster_path: string | null;
  vote_average: number;
  vote_count: number;
};

type PersonMovieCredit = PersonCreditBase & {
  media_type: "movie";
  title: string;
  release_date?: string;
};

type PersonTvCredit = PersonCreditBase & {
  media_type: "tv";
  name: string;
  first_air_date?: string;
  episode_count?: number;
};

export type PersonCastCredit = (PersonMovieCredit | PersonTvCredit) & {
  character?: string;
};

export type PersonCrewCredit = (PersonMovieCredit | PersonTvCredit) & {
  department: string;
  job: string;
};

export type PersonCredit = PersonCastCredit | PersonCrewCredit;

export type PersonDetails = {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  deathday: string | null;
  place_of_birth: string | null;
  known_for_department: KnownForDepartment;
  imdb_id: string | null;
  homepage: string | null;
  profile_path: string | null;
  combined_credits: {
    cast: PersonCastCredit[];
    crew: PersonCrewCredit[];
  };
};

type MultiSearchBase = {
  adult?: boolean;
  id: number;
};

export type MultiSearchItem =
  | (MultiSearchBase & {
      media_type: "movie";
      title: string;
      release_date?: string;
      poster_path: string | null;
    })
  | (MultiSearchBase & {
      media_type: "tv";
      name: string;
      first_air_date?: string;
      poster_path: string | null;
    })
  | (MultiSearchBase & {
      media_type: "person";
      name: string;
      known_for_department?: string | null;
      profile_path: string | null;
    })
  | (MultiSearchBase & { media_type: "collection" });

export type MediaType = "movie" | "tv";

export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type TvShow = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  first_air_date: string;
  name: string;
  vote_average: number;
  vote_count: number;
};

type KnownFor = {
  adult: boolean;
  backdrop_path: null | string;
  id: number;
  name?: string;
  original_name?: string;
  overview: string;
  poster_path: string | null;
  media_type: MediaType;
  original_language: string;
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
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  known_for: KnownFor[];
};

export type Genre = {
  id: number;
  name: string;
};

export type CastMember = {
  id: number;
  credit_id: string;
  name: string;
  character: string;
  profile_path: string | null;
};

export type SeriesCastMember = {
  id: number;
  name: string;
  profile_path: string | null;
  roles: {
    credit_id: string;
    character: string;
    episode_count: number;
  }[];
};

type CrewMember = {
  id: number;
  name: string;
  job: string;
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

type ImageResult = {
  file_path: string;
  iso_639_1: string | null;
  width: number;
  height: number;
};

type ReleaseDate = {
  type: number;
  release_date: string;
};

export type Season = {
  id: number;
  name: string;
  overview: string;
  air_date: string | null;
  episode_count: number;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
};

export type WatchService = {
  provider_id: number;
  provider_name: string;
  logo_path: string;
};

export type WatchServiceKind = "flatrate" | "free" | "ads" | "rent" | "buy";

export type CountryWatchServices = Partial<
  Record<WatchServiceKind, WatchService[]>
>;

export type WatchServicesResponse = {
  results: Partial<Record<string, CountryWatchServices>>;
};

type MediaDetailsBase = {
  genres: Genre[];
  status: string;
  tagline: string;
  images: {
    backdrops: ImageResult[];
    logos: ImageResult[];
  };
  videos: {
    results: VideoResult[];
  };
  "watch/providers": WatchServicesResponse;
};

export type MovieDetails = {
  runtime: number | null;
  budget: number;
  revenue: number;
  production_companies: { name: string }[];
  belongs_to_collection: { id: number } | null;
  credits: {
    cast: CastMember[];
    crew: CrewMember[];
  };
  release_dates: {
    results: { iso_3166_1: string; release_dates: ReleaseDate[] }[];
  };
  recommendations: {
    results: Movie[];
  };
} & MediaDetailsBase &
  Movie;

export type TvShowDetails = {
  number_of_seasons: number;
  number_of_episodes: number;
  last_air_date: string | null;
  created_by: { id: number; name: string }[];
  networks: { name: string }[];
  seasons: Season[];
  aggregate_credits: {
    cast: SeriesCastMember[];
  };
  recommendations: {
    results: TvShow[];
  };
} & MediaDetailsBase &
  TvShow;

export type MovieCollection = {
  name: string;
  parts: Movie[];
};

export type TrendingResult =
  | ({ media_type: "movie" } & Movie)
  | ({ media_type: "tv" } & TvShow)
  | { media_type: "person" };

type PersonCreditBase = {
  adult: boolean;
  id: number;
  genre_ids?: number[];
  backdrop_path: string | null;
  poster_path: string | null;
  vote_count?: number;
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
  first_credit_air_date?: string;
  episode_count?: number;
};

export type PersonCastCredit = (PersonMovieCredit | PersonTvCredit) & {
  character?: string;
  order?: number;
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
  known_for_department: string;
  profile_path: string | null;
  images: {
    profiles: ImageResult[];
  };
  combined_credits: {
    cast: PersonCastCredit[];
    crew: PersonCrewCredit[];
  };
};

type MultiSearchBase = {
  adult?: boolean;
  id: number;
};

type MultiSearchTitle = MultiSearchBase & {
  poster_path: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
  vote_count?: number;
};

type KnownForTitle =
  | { media_type: "movie"; title?: string }
  | { media_type: "tv"; name?: string };

export type MultiSearchItem =
  | (MultiSearchTitle & {
      media_type: "movie";
      title: string;
      release_date?: string;
    })
  | (MultiSearchTitle & {
      media_type: "tv";
      name: string;
      first_air_date?: string;
    })
  | (MultiSearchBase & {
      media_type: "person";
      name: string;
      known_for_department?: string | null;
      known_for?: KnownForTitle[];
      profile_path: string | null;
    })
  | (MultiSearchBase & { media_type: "collection" });

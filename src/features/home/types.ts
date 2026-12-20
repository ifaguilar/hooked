import type { MediaListItem, MediaVideo } from "@/features/media/types";
import type { PersonCardItem } from "@/features/people/types";
import type {
  MovieDetails,
  TrendingResult,
  TvShowDetails,
} from "@/lib/tmdb/types/model";

export type HomeTitle = Exclude<TrendingResult, { media_type: "person" }>;

export type HomeDetails = Pick<
  MovieDetails,
  "images" | "videos" | "backdrop_path" | "overview"
> &
  Partial<Pick<MovieDetails, "runtime">> &
  Partial<Pick<TvShowDetails, "number_of_seasons">>;

export type FeaturedTitle = MediaListItem & {
  overview?: string;
  trailer?: MediaVideo;
};

export type NewTrailer = {
  movieId: number;
  title: string;
  picturePath: string;
  video: MediaVideo;
};

export type HomePage = {
  featured: FeaturedTitle[];
  trending: MediaListItem[];
  inCinemas: MediaListItem[];
  newTrailers: NewTrailer[];
  comingSoon: MediaListItem[];
  tvWorthStarting: MediaListItem[];
  people: PersonCardItem[];
};

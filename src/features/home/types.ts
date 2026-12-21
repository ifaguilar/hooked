import type {
  MediaListItem,
  MediaVideo,
  TrendingTitle,
} from "@/features/media/types";
import type { PersonCardItem } from "@/features/people/types";
import type { MovieDetails, TvShowDetails } from "@/lib/tmdb/types/model";

export type HomeTitle = TrendingTitle;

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

import { Link } from "@tanstack/react-router";

import { ScrollRow } from "@/components/layout/scroll-row";
import { SeeAllLink } from "@/components/layout/see-all-link";
import { PosterImage } from "@/features/media/components/poster-image";
import type { MediaCardItem } from "@/features/media/types";
import { mediaLink } from "@/features/media/utils/media-link";

export function ComingSoon({ movies }: { movies: MediaCardItem[] }) {
  return (
    <ScrollRow
      title="Coming soon"
      action={<SeeAllLink to="/movies/upcoming" list="movies coming soon" />}
    >
      {movies.map((movie) => (
        <li key={movie.id} className="w-40 md:w-50">
          <Link
            {...mediaLink(movie)}
            data-grow={`soon:${movie.type}-${movie.id}`}
            className="group block rounded-art"
          >
            <span
              data-grow-picture
              className="block aspect-2/3 overflow-hidden rounded-art bg-card"
            >
              <PosterImage
                path={movie.posterPath}
                sizes="(min-width: 801px) 200px, 160px"
                className="transition-transform duration-700 ease-out-soft group-hover:scale-105"
              />
            </span>
            <strong className="mt-3.5 block text-lg leading-tight font-bold text-balance wrap-break-word">
              {movie.title}
            </strong>
            <span className="mt-1 block text-lg font-bold">{movie.date}</span>
          </Link>
        </li>
      ))}
    </ScrollRow>
  );
}

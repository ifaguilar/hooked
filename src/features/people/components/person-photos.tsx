import { Picture } from "@/components/layout/picture";
import { ScrollRow } from "@/components/layout/scroll-row";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";

type PersonPhotosProps = {
  name: string;
  photos: string[];
};

export function PersonPhotos({ name, photos }: PersonPhotosProps) {
  return (
    <ScrollRow title="Photos">
      {photos.map((photo, index) => (
        <li key={photo} className="w-50 md:w-70">
          <span className="block aspect-2/3 overflow-hidden rounded-art bg-card">
            <Picture
              src={getTMDBImageUrl(photo, "h632")}
              srcSet={getTMDBImageSrcSet(photo, ["h632", "w780"])}
              sizes="(min-width: 801px) 280px, 200px"
              alt={`${name}, photo ${index + 1} of ${photos.length}`}
              loading="lazy"
              className="size-full object-cover"
            />
          </span>
        </li>
      ))}
    </ScrollRow>
  );
}

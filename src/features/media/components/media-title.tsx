import type { CSSProperties } from "react";

import { Picture } from "@/components/layout/picture";
import type { MediaPage } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

const LONG_TITLE_LENGTH = 30;

type MediaTitleProps = Pick<MediaPage, "title" | "logo">;

export function MediaTitle({ title, logo }: MediaTitleProps) {
  const style: CSSProperties & Record<"--ratio", number | undefined> = {
    "--ratio": logo?.ratio,
  };

  return (
    <h1
      data-long={title.length > LONG_TITLE_LENGTH || undefined}
      style={style}
      className="media-title"
    >
      {logo ? (
        <Picture
          src={getTMDBImageUrl(logo.path, "w500")}
          alt={title}
          fallback={title}
          fetchPriority="high"
        />
      ) : (
        title
      )}
    </h1>
  );
}

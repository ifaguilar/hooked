import { Picture } from "@/components/layout/picture";
import { Glow } from "@/features/media/components/glow";
import { MediaFacts } from "@/features/media/components/media-facts";
import { MediaTitle } from "@/features/media/components/media-title";
import { PersonBiography } from "@/features/people/components/person-biography";
import type { PersonPage } from "@/features/people/types";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";
import { cn } from "@/utils/cn";

const PORTRAIT_WIDTH = 780;
const PORTRAIT_HEIGHT = 1170;

export function PersonStage({ person }: { person: PersonPage }) {
  const { name, profilePath, biography, facts } = person;
  const preview = getTMDBImageUrl(profilePath, "w185");

  return (
    <section
      aria-label={name}
      className={cn(
        "wrap grid items-center gap-6 pt-3 md:items-start md:gap-[6vw] xl:items-center",
        profilePath
          ? "md:grid-cols-[38vw_minmax(0,1fr)] xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)]"
          : "md:grid-cols-[30vw_minmax(0,1fr)] xl:grid-cols-[minmax(0,340px)_minmax(0,1fr)]",
      )}
    >
      <div
        className={cn(
          "relative isolate md:w-full",
          profilePath ? "w-full" : "w-3/5",
        )}
      >
        <Glow src={preview} />
        <div
          data-grow-target
          style={preview ? { backgroundImage: `url(${preview})` } : undefined}
          className="aspect-4/5 overflow-hidden rounded-[40px] bg-card bg-cover bg-[50%_20%] md:rounded-frame"
        >
          <Picture
            src={getTMDBImageUrl(profilePath, "h632")}
            srcSet={getTMDBImageSrcSet(profilePath, ["h632", "w780"])}
            sizes="(min-width: 1280px) 480px, (min-width: 801px) 38vw, 92vw"
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            alt={`Portrait of ${name}`}
            fetchPriority="high"
            releasesHold
            className="size-full object-cover object-[50%_20%]"
          />
        </div>
      </div>

      <div
        data-grow-copy
        className="relative flex min-w-0 flex-col items-start gap-5 md:gap-8"
      >
        <MediaTitle title={name} />
        {biography.length > 0 ? (
          <PersonBiography paragraphs={biography} />
        ) : null}
        {facts.length > 0 ? (
          <MediaFacts
            facts={facts}
            className="flex flex-wrap gap-x-14 gap-y-5"
          />
        ) : null}
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";

import { Picture } from "@/components/layout/picture";
import { ScrollRow } from "@/components/layout/scroll-row";
import type { MediaPageCastMember } from "@/features/media/types";
import { getTMDBImageUrl } from "@/lib/tmdb/utils/get-tmdb-image-url";

type MediaDetailsCastProps = {
  cast: MediaPageCastMember[];
};

export function MediaDetailsCast({ cast }: MediaDetailsCastProps) {
  return (
    <ScrollRow title="Top billed cast">
      {cast.map((member) => (
        <li key={member.creditId} className="w-24 md:w-32">
          <CastCard member={member} />
        </li>
      ))}
    </ScrollRow>
  );
}

function CastCard({ member }: { member: MediaPageCastMember }) {
  return (
    <Link
      to="/people/$personId"
      params={{ personId: member.personId }}
      data-grow={`cast:${member.creditId}`}
      className="flex flex-col items-center gap-2 rounded-art text-center"
    >
      <div
        data-grow-picture
        className="size-20 overflow-hidden rounded-full md:size-28"
      >
        <Picture
          src={getTMDBImageUrl(member.profilePath, "w185")}
          loading="lazy"
          className="size-full object-cover object-top"
        />
      </div>
      <div className="w-full">
        <p className="truncate leading-tight font-semibold">{member.name}</p>
        <p className="truncate text-[0.9375rem] leading-tight text-muted-foreground">
          {member.character}
        </p>
      </div>
    </Link>
  );
}

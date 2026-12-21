import { Link } from "@tanstack/react-router";

import { ScrollRow } from "@/components/layout/scroll-row";
import { PosterImage } from "@/features/media/components/poster-image";
import type { MediaPageCastMember } from "@/features/media/types";

type MediaDetailsCastProps = {
  cast: MediaPageCastMember[];
};

export function MediaDetailsCast({ cast }: MediaDetailsCastProps) {
  return (
    <ScrollRow title="Cast">
      {cast.map((member) => (
        <li key={member.creditId} className="w-37 md:w-50">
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
      className="group block rounded-art"
    >
      <span
        data-grow-picture
        className="block aspect-4/5 overflow-hidden rounded-art bg-card"
      >
        <PosterImage
          path={member.profilePath}
          kind="profile"
          sizes="(min-width: 801px) 200px, 148px"
          className="object-top transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      </span>
      <strong className="mt-3.5 block leading-tight font-bold text-balance wrap-break-word">
        {member.name}
      </strong>
      {member.character ? (
        <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
          {member.character}
        </span>
      ) : null}
    </Link>
  );
}

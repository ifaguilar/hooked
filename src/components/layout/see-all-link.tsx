import { Link } from "@tanstack/react-router";

import { buttonVariants } from "@/components/ui/button";
import { FIRST_PAGE } from "@/config/constants";

type SeeAllLinkProps = {
  to:
    | "/movies/now-playing"
    | "/movies/upcoming"
    | "/tv-shows/top-rated"
    | "/people/trending";
  list: string;
};

export function SeeAllLink({ to, list }: SeeAllLinkProps) {
  return (
    <Link
      to={to}
      search={{ page: FIRST_PAGE }}
      className={buttonVariants({ variant: "link", size: "text" })}
    >
      See all<span className="sr-only"> {list}</span>
    </Link>
  );
}

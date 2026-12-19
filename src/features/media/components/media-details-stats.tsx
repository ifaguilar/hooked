import { ExternalLink } from "@/components/layout/external-link";
import { Fact } from "@/components/layout/fact";
import type { MediaPage } from "@/features/media/types";

type MediaDetailsStatsProps = {
  page: MediaPage;
};

export function MediaDetailsStats({ page }: MediaDetailsStatsProps) {
  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-4 rounded-2xl border border-border/20 bg-card/50 p-5">
      {page.status ? <Fact label="Status">{page.status}</Fact> : null}
      <Fact label="Original Language">{page.language}</Fact>
      <Fact label="User Votes">{page.votes}</Fact>
      {page.homepage ? (
        <Fact label="Homepage">
          <ExternalLink href={page.homepage}>Visit site</ExternalLink>
        </Fact>
      ) : null}
    </dl>
  );
}

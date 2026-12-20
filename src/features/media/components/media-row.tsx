import type { ReactNode } from "react";

import { ScrollRow } from "@/components/layout/scroll-row";
import { MediaCard } from "@/features/media/components/media-card";
import type { MediaCardItem } from "@/features/media/types";

type MediaRowProps = {
  title: string;
  items: MediaCardItem[];
  action?: ReactNode;
};

export function MediaRow({ title, items, action }: MediaRowProps) {
  return (
    <ScrollRow title={title} action={action}>
      {items.map((item) => (
        <li key={`${item.type}-${item.id}`} className="w-38 md:w-55">
          <MediaCard
            item={item}
            section={title}
            sizes="(min-width: 801px) 220px, 152px"
          />
        </li>
      ))}
    </ScrollRow>
  );
}

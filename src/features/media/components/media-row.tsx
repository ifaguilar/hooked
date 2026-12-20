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
        <li key={`${item.type}-${item.media.id}`} className="w-38 md:w-55">
          <MediaCard section={title} {...item} />
        </li>
      ))}
    </ScrollRow>
  );
}

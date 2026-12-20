import type { ReactNode } from "react";

import { ScrollRow } from "@/components/layout/scroll-row";
import { MediaCard } from "@/features/media/components/media-card";
import type { MediaCardItem } from "@/features/media/types";

type MediaRowProps = {
  title: string;
  items: MediaCardItem[];
  action?: ReactNode;
  large?: boolean;
};

export function MediaRow({ title, items, action, large }: MediaRowProps) {
  return (
    <ScrollRow title={title} action={action}>
      {items.map((item) => (
        <li
          key={`${item.type}-${item.id}`}
          className={large ? "w-48 md:w-62" : "w-38 md:w-55"}
        >
          <MediaCard
            item={item}
            section={title}
            sizes={
              large
                ? "(min-width: 801px) 248px, 192px"
                : "(min-width: 801px) 220px, 152px"
            }
          />
        </li>
      ))}
    </ScrollRow>
  );
}

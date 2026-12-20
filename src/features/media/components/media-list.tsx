import {
  CardGrid,
  CardGridItem,
  PRIORITY_CARD_COUNT,
} from "@/components/layout/card-grid";
import { MediaCard } from "@/features/media/components/media-card";
import { WideMediaCard } from "@/features/media/components/wide-media-card";
import type { MediaListItem } from "@/features/media/types";

const WIDE_CARD_COUNT = 2;
const SECTION = "list";

export function MediaList({ items }: { items: MediaListItem[] }) {
  return (
    <CardGrid>
      {items.map((item, index) => {
        const isWide = index < WIDE_CARD_COUNT;

        return (
          <CardGridItem key={item.id} wide={isWide}>
            {isWide ? (
              <WideMediaCard item={item} section={SECTION} />
            ) : (
              <MediaCard
                item={item}
                section={SECTION}
                sizes="(min-width: 1280px) 16vw, (min-width: 801px) 30vw, 45vw"
                priority={index < PRIORITY_CARD_COUNT}
              />
            )}
          </CardGridItem>
        );
      })}
    </CardGrid>
  );
}

import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { MissingPicture } from "@/components/branding/missing-picture";

type PictureProps = Omit<
  ComponentProps<"img">,
  "ref" | "onError" | "onLoad"
> & {
  fallback?: ReactNode;
  minWidth?: number;
};

const missingPicture = <MissingPicture />;

export function Picture({
  fallback = missingPicture,
  minWidth = 1,
  ...props
}: PictureProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!props.src || props.src === failedSrc) {
    return fallback;
  }

  function checkSize(image: HTMLImageElement | null) {
    if (image?.complete && image.currentSrc && image.naturalWidth < minWidth) {
      setFailedSrc(props.src);
    }
  }

  return (
    <img
      alt=""
      {...props}
      ref={checkSize}
      onLoad={(event) => checkSize(event.currentTarget)}
      onError={() => setFailedSrc(props.src)}
    />
  );
}

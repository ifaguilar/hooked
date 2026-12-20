import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { MissingPicture } from "@/components/branding/missing-picture";

type PictureProps = Omit<ComponentProps<"img">, "ref" | "onError"> & {
  fallback?: ReactNode;
};

const missingPicture = <MissingPicture />;

export function Picture({ fallback = missingPicture, ...props }: PictureProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!props.src || props.src === failedSrc) {
    return fallback;
  }

  function checkEarlyFailure(image: HTMLImageElement | null) {
    if (image?.complete && image.currentSrc && image.naturalWidth === 0) {
      setFailedSrc(props.src);
    }
  }

  return (
    <img
      alt=""
      {...props}
      ref={checkEarlyFailure}
      onError={() => setFailedSrc(props.src)}
    />
  );
}

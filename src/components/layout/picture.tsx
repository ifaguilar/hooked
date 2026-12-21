import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { MissingPicture } from "@/components/branding/missing-picture";
import { usePictureHold } from "@/components/layout/picture-hold";

type PictureProps = Omit<
  ComponentProps<"img">,
  "ref" | "onError" | "onLoad"
> & {
  fallback?: ReactNode;
  minWidth?: number;
  releasesHold?: boolean;
};

const missingPicture = <MissingPicture />;

export function Picture({
  fallback = missingPicture,
  minWidth = 1,
  releasesHold = false,
  ...props
}: PictureProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const hold = usePictureHold();

  if (!props.src || props.src === failedSrc) {
    return fallback;
  }

  if (hold.held && props.loading === "lazy") {
    return <img alt="" {...props} src={undefined} srcSet={undefined} />;
  }

  function release() {
    if (releasesHold) {
      hold.release();
    }
  }

  function checkSize(image: HTMLImageElement | null) {
    if (!image?.complete || !image.currentSrc) {
      return;
    }

    release();

    if (image.naturalWidth < minWidth) {
      setFailedSrc(props.src);
    }
  }

  return (
    <img
      alt=""
      {...props}
      ref={checkSize}
      onLoad={(event) => checkSize(event.currentTarget)}
      onError={() => {
        release();
        setFailedSrc(props.src);
      }}
    />
  );
}

import { useEffect, useRef } from "react";

import {
  FACE_EYES_PATH,
  FACE_MOUTH_PATH,
  FACE_PLATE_PATH,
} from "@/components/branding/face-paths";
import { cn } from "@/utils/cn";

const LOOK_DISTANCE_PX = 300;
const LOOK_REACH_PX = 3;
const HALF = 2;

type FaceProps = {
  mood: "surprised" | "sad";
  followsPointer?: boolean;
  className?: string;
};

export function Face({ mood, followsPointer, className }: FaceProps) {
  const faceRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const face = faceRef.current;

    if (
      !followsPointer ||
      !face ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    function look(event: PointerEvent) {
      if (!face || event.pointerType !== "mouse") {
        return;
      }

      const box = face.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / HALF);
      const y = event.clientY - (box.top + box.height / HALF);
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(distance / LOOK_DISTANCE_PX, 1) * LOOK_REACH_PX;

      face.style.setProperty("--look-x", `${(x / distance) * reach}px`);
      face.style.setProperty("--look-y", `${(y / distance) * reach}px`);
    }

    window.addEventListener("pointermove", look);

    return () => window.removeEventListener("pointermove", look);
  }, [followsPointer]);

  return (
    <svg
      ref={faceRef}
      viewBox="0 0 48 48"
      aria-hidden
      className={cn("shrink-0 forced-color-adjust-none", className)}
    >
      <path fill="var(--color-red-600)" d={FACE_PLATE_PATH} />
      <g fill="#fff" className="face-features">
        <path d={FACE_EYES_PATH} />
        {mood === "surprised" ? (
          <circle cx="24" cy="33.6" r="2.9" />
        ) : (
          <path transform="matrix(1 0 0 -1 0 66.4)" d={FACE_MOUTH_PATH} />
        )}
      </g>
    </svg>
  );
}

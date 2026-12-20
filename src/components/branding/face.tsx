import {
  FACE_EYES_PATH,
  FACE_MOUTH_PATH,
  FACE_PLATE_PATH,
} from "@/components/branding/face-paths";
import { cn } from "@/utils/cn";

type FaceProps = {
  mood: "surprised" | "sad";
  className?: string;
};

export function Face({ mood, className }: FaceProps) {
  return (
    <svg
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

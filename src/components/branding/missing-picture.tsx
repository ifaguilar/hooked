import { FACE_PATH } from "@/components/branding/face-paths";

export function MissingPicture() {
  return (
    <span className="grid size-full place-items-center bg-secondary text-muted-foreground">
      <svg viewBox="0 0 48 48" aria-hidden className="size-3/5">
        <path fill="currentColor" d={FACE_PATH} />
      </svg>
    </span>
  );
}

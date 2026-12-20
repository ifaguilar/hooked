import { Picture } from "@/components/layout/picture";

export function Glow({ src }: { src: string | undefined }) {
  return (
    <Picture
      src={src}
      loading="lazy"
      fallback={null}
      className="absolute inset-0 -z-10 size-full object-cover opacity-40 blur-3xl saturate-140 contrast-more:hidden forced-colors:hidden"
    />
  );
}

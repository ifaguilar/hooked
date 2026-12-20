import type { ReactNode } from "react";

import { Face } from "@/components/branding/face";

type MessagePageProps = {
  mood: "surprised" | "sad";
  title: string;
  text: string;
  actions: ReactNode;
  isAlert?: boolean;
  children?: ReactNode;
};

export function MessagePage({
  mood,
  title,
  text,
  actions,
  isAlert,
  children,
}: MessagePageProps) {
  return (
    <>
      <section className="wrap flex items-center gap-10 py-6 max-md:flex-col max-md:items-start max-md:gap-9 md:min-h-160 md:flex-row-reverse md:py-12 lg:gap-16 xl:gap-28">
        <div className="message-face relative w-44 shrink-0 md:w-65 xl:w-105">
          <Face
            mood={mood}
            followsPointer
            className="relative block size-full"
          />
        </div>
        <div role={isAlert ? "alert" : undefined} className="relative flex-1">
          <h1 className="text-6xl leading-none font-black tracking-tighter text-balance md:text-8xl xl:text-9xl">
            {title}
          </h1>
          <p className="mt-5 mb-6.5 max-w-md text-lg md:mt-7 md:mb-8 md:text-xl">
            {text}
          </p>
          <div className="flex flex-wrap gap-3">{actions}</div>
        </div>
      </section>
      {children}
    </>
  );
}

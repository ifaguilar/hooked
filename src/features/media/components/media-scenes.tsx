import { useState } from "react";

import { PageSection } from "@/components/layout/page-section";
import { Picture } from "@/components/layout/picture";
import { SectionHeading } from "@/components/layout/section-heading";
import { Glow } from "@/features/media/components/glow";
import {
  getTMDBImageSrcSet,
  getTMDBImageUrl,
} from "@/lib/tmdb/utils/get-tmdb-image-url";

type MediaScenesProps = {
  title: string;
  scenes: string[];
};

export function MediaScenes({ title, scenes }: MediaScenesProps) {
  const [shown, setShown] = useState([{ step: 0, scene: scenes[0] }]);
  const latest = shown.at(-1);
  const current = latest?.scene;

  if (!latest || !current) {
    return null;
  }

  function show(scene: string) {
    if (latest && scene !== current) {
      setShown([latest, { step: latest.step + 1, scene }]);
    }
  }

  return (
    <PageSection>
      <SectionHeading title="Scenes" />
      <div className="relative isolate grid">
        {shown.map(({ step, scene }) => (
          <div
            key={step}
            aria-hidden={step !== latest.step}
            className="appear relative col-start-1 row-start-1 min-w-0"
          >
            <Glow src={getTMDBImageUrl(scene, "w300")} />
            <div className="aspect-[4/3.4] overflow-hidden rounded-[40px] bg-card md:aspect-2/1 md:max-h-[calc(100svh-260px)] md:min-h-80 md:w-full md:rounded-frame">
              <Picture
                src={getTMDBImageUrl(scene, "w1280")}
                srcSet={getTMDBImageSrcSet(scene, ["w780", "w1280", "w1920"])}
                sizes="(min-width: 1600px) 1472px, 92vw"
                alt={`Scene from ${title}`}
                loading="lazy"
                className="size-full object-cover object-[50%_40%]"
              />
            </div>
          </div>
        ))}
      </div>

      {scenes.length > 1 ? (
        <fieldset
          aria-label="Scenes"
          className="relative grid grid-cols-3 gap-3.5 md:grid-cols-6 md:gap-4"
        >
          {scenes.map((scene, index) => (
            <button
              key={scene}
              type="button"
              aria-label={`Scene ${index + 1} of ${scenes.length}`}
              aria-pressed={scene === current}
              onClick={() => show(scene)}
              className="group aspect-video rounded-art ring-primary ring-offset-4 ring-offset-background transition-shadow duration-300 aria-pressed:ring-3 forced-colors:aria-pressed:outline-3"
            >
              <span className="block size-full overflow-hidden rounded-art opacity-60 transition-opacity duration-300 group-hover:opacity-100 group-aria-pressed:opacity-100">
                <Picture
                  src={getTMDBImageUrl(scene, "w300")}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </span>
            </button>
          ))}
        </fieldset>
      ) : null}
    </PageSection>
  );
}

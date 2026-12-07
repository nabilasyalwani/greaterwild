import type { Metadata } from "next";
import { SeasonPanel } from "@/entities/season";
import { getSeasons } from "@/entities/season/server";
import { getEpisodes } from "@/entities/episode/server";
import { RuneBand } from "@/shared/ui";
import { DriftingSky } from "@/widgets/drifting-sky";

export const metadata: Metadata = { title: "Stories" };

export default function StoriesPage() {
  return (
    <div className="relative isolate -mt-[92px] pt-[92px]">
      <DriftingSky />
      <main className="mx-auto flex max-w-[1360px] flex-col gap-11 px-[clamp(20px,4vw,56px)] pb-[110px] pt-10">
        <div className="flex flex-col items-center gap-3.5 text-center">
          <RuneBand className="text-[15px]">ᚦᛖ ᚲᚢᚱᚨᛏᛖᛞ ᚨᚱᚲᚺᛁᚹᛖ</RuneBand>
          <h1 className="m-0 font-heading text-[clamp(56px,7vw,104px)] font-normal leading-[0.95]">
            Stories
          </h1>
          <p className="m-0 max-w-[560px] text-[19px] font-light leading-[1.65] text-mist">
            Two seasons, kept exactly as they were written. Choose where to
            begin.
          </p>
        </div>
        <div className="flex flex-wrap gap-7">
          {getSeasons().map((s) => (
            <SeasonPanel
              key={s.slug}
              season={s}
              episodeCount={getEpisodes(s.slug).length}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

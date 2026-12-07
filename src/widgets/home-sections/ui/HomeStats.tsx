import { Reveal } from "@/shared/ui";

export type Stat = { value: string; label: string; color: string };

export function HomeStats({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-ink-night px-[clamp(20px,5vw,72px)] py-[100px]">
      <Reveal
        stagger={0.12}
        className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-10"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-2 border-l pl-6"
            style={{
              borderColor: `color-mix(in srgb, ${s.color} 40%, transparent)`,
            }}
          >
            <span
              className="font-heading text-[88px] leading-none"
              style={{
                color: s.color,
                textShadow: `0 0 30px color-mix(in srgb, ${s.color} 45%, transparent)`,
              }}
            >
              {s.value}
            </span>
            <span className="text-[15px] uppercase tracking-[0.2em] text-mist">
              {s.label}
            </span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

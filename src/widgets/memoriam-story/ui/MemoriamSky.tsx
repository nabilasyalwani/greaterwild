import { Butterfly } from "@/shared/ui";

const PETAL_COLORS = ["#54F9FB", "#F4F4C7", "#9FF6F7", "#89B1C3"];
const PETALS = Array.from({ length: 34 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${((i * 157 + 60) % 5000) / 50}%`,
  size: 10 + ((i * 7) % 14),
  color: PETAL_COLORS[i % 4],
  delay: `-${(i % 7) * 0.6}s`,
  duration: `${3 + (i % 4)}s`,
}));
const FLIES = Array.from({ length: 9 }, (_, i) => ({
  w: 22 + ((i * 9) % 22),
  color: i % 3 === 2 ? "#F4F4C7" : "#54F9FB",
  left: `${(i * 53 + 7) % 92}%`,
  top: `${4 + i * 11}%`,
  delay: `-${i}s`,
}));

/** Page-long sky for In Memoriam: twinkling four-point stars and butterflies. */
export function MemoriamSky() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="stars absolute inset-0 opacity-70" />
      <div className="stars-sm absolute inset-0 opacity-35" />
      <div className="absolute -left-[15%] top-[900px] h-[900px] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(44,55,91,0.6),rgba(26,29,39,0))]" />
      <div className="absolute -right-[20%] top-[2100px] h-[1000px] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgba(34,69,129,0.5),rgba(26,29,39,0))]" />
      <div className="absolute -left-[10%] top-[3400px] h-[900px] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(34,69,129,0.4),rgba(26,29,39,0))]" />
      {PETALS.map((p, i) => (
        <svg
          key={i}
          width={p.size}
          height={p.size}
          viewBox="0 0 20 20"
          className="absolute animate-twinkle"
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration,
            filter: `drop-shadow(0 0 6px ${p.color})`,
          }}
        >
          <path
            d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4 Z"
            fill={p.color}
          />
        </svg>
      ))}
      {FLIES.map((b, i) => (
        <Butterfly
          key={i}
          width={b.w}
          color={b.color}
          className="animate-float opacity-75 [animation-duration:8s]"
          style={{ left: b.left, top: b.top, animationDelay: b.delay }}
        />
      ))}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/shared/lib/use-reduced-motion";

export const SPEEDS = [
  { label: "Slow", pxPerSecond: 20 },
  { label: "Normal", pxPerSecond: 40 },
  { label: "Fast", pxPerSecond: 75 },
] as const;

/**
 * Scrolls the window steadily while playing. Stops at the bottom, when the
 * reader scrolls by hand with the wheel or keys, and never runs for visitors
 * who prefer reduced motion.
 */
export function useAutoScroll() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const active = playing && !reduce;

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    let carry = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      carry += SPEEDS[speed].pxPerSecond * dt;
      const whole = Math.floor(carry);
      if (whole > 0) {
        carry -= whole;
        window.scrollBy(0, whole);
      }
      const el = document.scrollingElement ?? document.documentElement;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const stop = () => setPlaying(false);
    const onKey = (e: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      )
        stop();
    };
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", onKey);
    };
  }, [active, speed]);

  return {
    available: !reduce,
    playing: active,
    speedLabel: SPEEDS[speed].label,
    toggle: () => setPlaying((p) => !p),
    cycleSpeed: () => setSpeed((s) => (s + 1) % SPEEDS.length),
  };
}

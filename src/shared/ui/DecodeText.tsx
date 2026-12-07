"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";

const RUNES = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";

/**
 * Text that starts as runes and resolves letter by letter once it scrolls
 * into view. Screen readers always get the real text.
 */
export function DecodeText({
  text,
  speed = 90,
  className,
}: {
  text: string;
  /** Milliseconds per letter. */
  speed?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => {
      setStep((s) => {
        if (s >= text.length) clearInterval(id);
        return Math.min(s + 1, text.length);
      });
    }, speed);
    return () => clearInterval(id);
  }, [started, text, speed]);

  const shown = reduce
    ? text
    : Array.from(text, (ch, i) =>
        i < step || ch === " " ? ch : RUNES[(i * 7 + step * 3) % RUNES.length],
      ).join("");

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

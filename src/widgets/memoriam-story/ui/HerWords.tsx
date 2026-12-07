"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useState } from "react";
import type { Author } from "@/entities/author";
import { ChevronIcon, RoundButton } from "@/shared/ui";

/** Favourite lines from her stories, one at a time. */
export function HerWords({ quotes }: { quotes: Author["quotes"] }) {
  const [i, setI] = useState(0);
  const n = quotes.length;
  const q = quotes[i];
  if (!q) return null;

  return (
    <MotionConfig reducedMotion="user">
      <span
        className="pt-[30px] font-heading text-[120px] leading-[0.4] text-rune-cyan"
        aria-hidden="true"
      >
        “
      </span>
      <div className="min-h-[160px]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={i}
            className="m-0 flex flex-col gap-[30px]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <blockquote
              lang="id"
              className="m-0 font-heading text-[clamp(30px,3.4vw,46px)] leading-[1.3]"
            >
              {q.text}
            </blockquote>
            <figcaption className="text-[15px] tracking-[0.22em] text-mist">
              {q.source}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {n > 1 && (
        <div className="flex items-center gap-6 pt-1.5">
          <RoundButton
            onClick={() => setI((i - 1 + n) % n)}
            aria-label="Previous quote"
          >
            <ChevronIcon direction="left" size={18} />
          </RoundButton>
          <div className="flex gap-2.5">
            {quotes.map((_, k) => (
              <button
                key={k}
                type="button"
                aria-label={`Quote ${k + 1}`}
                aria-current={k === i ? "true" : undefined}
                onClick={() => setI(k)}
                className="size-2.5 cursor-pointer rounded-full border-0 bg-moon-cream/30 p-0 aria-[current=true]:bg-rune-cyan aria-[current=true]:shadow-[0_0_10px_#54F9FB]"
              />
            ))}
          </div>
          <RoundButton
            onClick={() => setI((i + 1) % n)}
            aria-label="Next quote"
          >
            <ChevronIcon direction="right" size={18} />
          </RoundButton>
        </div>
      )}
    </MotionConfig>
  );
}

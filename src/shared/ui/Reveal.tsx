"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { cn } from "../lib/utils";

/**
 * Children rise in as they scroll into view. With `stagger`, each direct child
 * rises in turn (chapter cards, stat columns).
 */
export function Reveal({
  children,
  stagger = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  stagger?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(el.children) : [el];
        gsap.from(targets, {
          y,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

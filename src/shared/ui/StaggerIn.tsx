"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "../lib/gsap";

/**
 * Children rise in one after another when this mounts (menus, panels, lists
 * that appear on demand). For scroll-triggered entrances use Reveal instead.
 */
export function StaggerIn({
  children,
  className,
  selector,
  y = 14,
  stagger = 0.05,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Animate these descendants instead of the direct children. */
  selector?: string;
  y?: number;
  stagger?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = selector
          ? el.querySelectorAll(selector)
          : Array.from(el.children);
        gsap.from(targets, {
          y,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          // Long lists finish within half a second instead of trickling in.
          stagger: Math.min(stagger, 0.5 / Math.max(1, targets.length)),
          delay,
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

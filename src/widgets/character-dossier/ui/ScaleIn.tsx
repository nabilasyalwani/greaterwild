"use client";

import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** The dossier's arch frame grows in from card size, as if opened from the roster. */
export function ScaleIn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: -4 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

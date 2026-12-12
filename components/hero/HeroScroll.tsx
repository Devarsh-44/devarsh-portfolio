"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Pins the hero for a short stretch of scroll. While pinned, the wordmark
 * (with Devarsh sitting on it) drifts up a little, one layer, so he never
 * leaves his seat. Reduced motion: pinned, but still.
 */
export function HeroScroll({ stage, children }: { stage: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <div ref={ref} className="relative h-[140svh]">
      <div className="hero-viewport sticky top-0 h-svh overflow-hidden">
        <motion.div className="absolute inset-0 will-change-transform" style={still ? undefined : { y }}>
          {stage}
        </motion.div>
        {children}
      </div>
    </div>
  );
}

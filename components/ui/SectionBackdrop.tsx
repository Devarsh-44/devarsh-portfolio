"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * A section's name set huge in the hero's display face, outlined and faint,
 * behind the section and bleeding off both edges. It slides sideways as the
 * section scrolls past, so the page has a slow layer of type moving under
 * it. Decorative (aria-hidden); still under reduced motion.
 */
export function SectionBackdrop({ word }: { word: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-18%"]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-0 -z-10 w-screen -translate-x-1/2 -translate-y-[42%] select-none overflow-hidden"
    >
      <motion.p className="section-backdrop whitespace-nowrap pl-[6vw] font-display leading-none" style={still ? undefined : { x }}>
        {word}
      </motion.p>
    </div>
  );
}

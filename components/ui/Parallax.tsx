"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Drifts its child against the scroll while it crosses the viewport: from
 * `distance` px below to `distance` px above, with an optional small turn.
 * Transform only. Still under reduced motion.
 */
export function Parallax({
  children,
  distance = 40,
  turn = 0,
  className,
}: {
  children: ReactNode;
  distance?: number;
  turn?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-turn, turn]);

  return (
    <motion.div ref={ref} className={className} style={still ? undefined : { y, rotate }}>
      {children}
    </motion.div>
  );
}

"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

/**
 * Two rows of big display type running in opposite directions across a
 * slightly tilted band. They drift on their own and speed up (and flip
 * direction) with the speed of your scroll, like the page has momentum.
 * Decorative: the words are aria-hidden duplicates of the site's pitch.
 * Still, readable rows under reduced motion.
 */

function wrap(min: number, max: number, v: number) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

function Row({
  words,
  speed,
  velocity,
  outline = false,
  still,
}: {
  words: readonly string[];
  speed: number;
  velocity: MotionValue<number>;
  outline?: boolean;
  still: boolean;
}) {
  const base = useMotionValue(0);
  const dir = useRef(1);
  const boost = useTransform(velocity, [0, 1200], [0, 6], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (still) return;
    const b = boost.get();
    if (b < 0) dir.current = -1;
    else if (b > 0) dir.current = 1;
    const move = dir.current * speed * (delta / 1000) * (1 + Math.abs(b));
    base.set(base.get() + move);
  });

  const line = (
    <span className="flex shrink-0 items-center gap-[0.4em] pr-[0.4em]">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-[0.4em]">
          <span>{w}</span>
          <span className="inline-block size-[0.22em] rounded-full bg-current opacity-60" />
        </span>
      ))}
    </span>
  );

  return (
    <motion.div
      className={`flex w-max whitespace-nowrap font-display leading-none ${outline ? "kinetic-outline" : "text-accent"}`}
      style={{ x }}
    >
      {line}
      {line}
      {line}
      {line}
    </motion.div>
  );
}

export function KineticBand({ words }: { words: readonly string[] }) {
  const still = Boolean(useReducedMotion());
  const { scrollY } = useScroll();
  const raw = useVelocity(scrollY);
  const velocity = useSpring(raw, { damping: 50, stiffness: 400 });

  return (
    <div aria-hidden className="kinetic-band relative -rotate-2 overflow-hidden py-6 sm:py-10">
      <Row words={words} speed={-2.2} velocity={velocity} still={still} />
      <div className="mt-2 sm:mt-4">
        <Row words={words} speed={2.2} velocity={velocity} outline still={still} />
      </div>
    </div>
  );
}

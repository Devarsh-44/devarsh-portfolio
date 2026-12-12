"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

/**
 * The page's closing line, set in the hero's display face and revealed the way
 * DEVARSH is: letters swing up out of a mask line, left to right, the first
 * time it comes into view. It is the email link, so the page ends on the ask.
 * Visible without JS (data-reveal) and still under reduced motion.
 */
const line: Variants = { show: { transition: { staggerChildren: 0.065 } } };
const letter: Variants = {
  hidden: { y: "112%", rotate: 7 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: [0.19, 1, 0.22, 1] } },
};

export function ClosingWord({ text, href, label }: { text: string; href: string; label: string }) {
  const still = Boolean(useReducedMotion());

  return (
    <a
      href={href}
      aria-label={label}
      className="group block w-fit max-w-full transition-colors hover:text-accent focus-visible:text-accent"
    >
      <motion.span
        aria-hidden
        className="closing-word block overflow-hidden whitespace-nowrap font-display leading-none"
        initial={still ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        variants={line}
      >
        {[...text].map((ch, i) => (
          <motion.span
            key={i}
            data-reveal
            className="inline-block origin-bottom-left"
            style={{ "--i": i } as CSSProperties}
            variants={letter}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
      </motion.span>
    </a>
  );
}

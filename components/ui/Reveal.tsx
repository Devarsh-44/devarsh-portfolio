"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

/**
 * The site's one scroll-reveal vocabulary. Each piece plays once, when it
 * first comes into view, and animates only opacity and transform.
 *
 * - Reveal: a block fades up (paragraphs, cards, sheets).
 * - RevealList + RevealItem: a group whose items pop in one after another.
 *
 * Text starts hidden only while JavaScript runs: every element carries
 * data-reveal, which the no-JS rule in globals.css forces visible. Under
 * reduced motion everything renders in place.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const VIEW = { once: true, amount: "some" as const, margin: "0px 0px -12% 0px" };

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const still = Boolean(useReducedMotion());
  return (
    <motion.div
      data-reveal
      className={className}
      initial={still ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const list: Variants = { show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 22 } },
};

const lists = { ul: motion.ul, ol: motion.ol, div: motion.div, dl: motion.dl };
const items = { li: motion.li, div: motion.div };

export function RevealList({
  children,
  as = "ul",
  className,
}: {
  children: ReactNode;
  as?: keyof typeof lists;
  className?: string;
}) {
  const still = Boolean(useReducedMotion());
  const C = lists[as];
  return (
    <C className={className} initial={still ? false : "hidden"} whileInView="show" viewport={VIEW} variants={list}>
      {children}
    </C>
  );
}

export function RevealItem({
  children,
  as = "li",
  className,
}: {
  children: ReactNode;
  as?: keyof typeof items;
  className?: string;
}) {
  const C = items[as];
  return (
    <C data-reveal className={className} variants={item}>
      {children}
    </C>
  );
}

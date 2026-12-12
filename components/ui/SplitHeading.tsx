"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

/**
 * A section h2 whose words rise and settle in turn the first time it comes
 * into view: each word lifts from 45% below, untilts from 2deg and fades in.
 * The words stay real text inside the h2. Visible without JS (data-reveal)
 * and still under reduced motion.
 */
const line: Variants = { show: { transition: { staggerChildren: 0.06 } } };
const word: Variants = {
  hidden: { opacity: 0, y: "45%", rotate: 2 },
  show: { opacity: 1, y: "0%", rotate: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export function SplitHeading({ text, className = "" }: { text: string; className?: string }) {
  const still = Boolean(useReducedMotion());
  const words = text.split(" ");

  return (
    <motion.h2
      className={className}
      initial={still ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: "some", margin: "0px 0px -12% 0px" }}
      variants={line}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <motion.span data-reveal className="inline-block origin-bottom-left" variants={word}>
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.h2>
  );
}

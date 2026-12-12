"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * One terracotta pen line drawn down the left gutter as you scroll, from About
 * to the end, passing every section's numbered eyebrow. A small pen tip rides
 * the end of the line. Decorative, desktop only (lg+). Under reduced motion it
 * is drawn in full and the tip sits at the end.
 */

/** A hand-wobbled vertical line, `h` px tall, centred on x = 12. */
function threadPath(h: number) {
  let d = "M12 0";
  for (let y = 24; y <= h; y += 24) {
    const x = 12 + Math.sin(y / 140) * 4 + Math.sin(y / 53) * 1.4;
    d += ` L${x.toFixed(1)} ${y}`;
  }
  return d;
}

export function ScrollThread() {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const [h, setH] = useState(0);
  const still = Boolean(useReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end end"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.0005 });
  const d = useMemo(() => (h ? threadPath(h) : ""), [h]);

  const placeTip = (v: number) => {
    const path = pathRef.current;
    const tip = tipRef.current;
    if (!path || !tip) return;
    const pt = path.getPointAtLength(Math.max(0, Math.min(1, v)) * path.getTotalLength());
    tip.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
  };
  useMotionValueEvent(drawn, "change", (v) => !still && placeTip(v));
  useEffect(() => placeTip(still ? 1 : drawn.get()), [d, still, drawn]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-[max(0.5rem,calc(50%-38rem))] hidden w-6 lg:block"
    >
      {h > 0 && (
        <svg width="24" height={h} viewBox={`0 0 24 ${h}`} className="overflow-visible text-accent">
          <path d={d} fill="none" stroke="currentColor" strokeOpacity={0.16} strokeWidth={1.5} strokeDasharray="2 7" />
          <motion.path
            ref={pathRef}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            style={{ pathLength: still ? 1 : drawn }}
          />
          <circle ref={tipRef} r={4} fill="currentColor" />
        </svg>
      )}
    </div>
  );
}

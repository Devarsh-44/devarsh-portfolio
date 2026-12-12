"use client";

import { useEffect, useRef } from "react";

/**
 * The page is the paper and the cursor is a pen: moving the mouse leaves a
 * soft line that dries and fades in about a second. It is chalk on the dark
 * desk and graphite on paper (it reads the live tone colour, so it follows the
 * dark-to-paper switch), thinner when the hand moves fast, and it scrolls with
 * the page as if drawn on it. Sits behind all content and never takes input.
 *
 * Mouse and pen only (no touch, where it would fight scrolling). Off under
 * reduced motion. Draws only while there is ink on the page; idle otherwise.
 */

const LIFE = 1100; // ms a stroke takes to dry and fade
const MAX_POINTS = 320;

type Pt = { x: number; y: number; t: number; w: number; brk: boolean };

export function InkTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    // Points are stored in page coordinates, so the ink moves with the page.
    const pts: Pt[] = [];
    let last: Pt | null = null;
    let frame = 0;

    const ink = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--tone-chalk").trim();
      return v || "#ede8df";
    };
    const paper = () => document.documentElement.dataset.tone === "paper";

    const draw = () => {
      frame = 0;
      const now = performance.now();
      while (pts.length && now - pts[0].t > LIFE) pts.shift();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (pts.length > 1) {
        const sy = window.scrollY;
        ctx.strokeStyle = ink();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const base = paper() ? 0.5 : 0.32;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1];
          const b = pts[i];
          if (b.brk) continue;
          const age = (now - b.t) / LIFE;
          ctx.globalAlpha = base * (1 - age) * (1 - age);
          ctx.lineWidth = b.w * (1 - age * 0.5);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y - sy);
          ctx.lineTo(b.x, b.y - sy);
          ctx.stroke();
        }
      }
      if (pts.length) frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY + window.scrollY;
      let w = 2.2;
      let brk = false;
      if (last) {
        const dt = Math.max(now - last.t, 1);
        const speed = Math.hypot(x - last.x, y - last.y) / dt; // px per ms
        // A pause or a jump (pointer re-entering elsewhere) lifts the pen.
        brk = dt > 120 || Math.hypot(x - last.x, y - last.y) > 140;
        // Fast hand, thin line; slow hand, fuller line. Eased from the last width.
        const target = Math.max(0.7, Math.min(3, 3.1 - speed * 1.1));
        w = last.w + (target - last.w) * 0.35;
      }
      const p = { x, y, t: now, w, brk };
      pts.push(p);
      if (pts.length > MAX_POINTS) pts.shift();
      last = p;
      wake();
    };
    const leave = () => {
      last = null;
    };
    const scroll = () => {
      if (pts.length) wake();
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}

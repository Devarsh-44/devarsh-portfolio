"use client";

import { useEffect } from "react";

/**
 * Makes the hero wordmark respond to the cursor: letters near the pointer
 * lift and lean toward it, then settle back when it moves away or leaves.
 * Each letter's slot moves as one, so a figure attached to a letter rides
 * along with it. Uses the individual `translate` and `rotate` properties,
 * which compose with the reveal animation's transform. Mouse only; off under
 * reduced motion. Renders nothing.
 */
const REACH = 260; // px of influence around the pointer
const LIFT = 26; // px at full strength
const LEAN = 7; // deg at full strength

export function LetterMagnet({ scopeId }: { scopeId: string }) {
  useEffect(() => {
    const scope = document.getElementById(scopeId);
    if (!scope) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = [...scope.querySelectorAll<HTMLElement>(".hero-slot")];
    const groups = new Map<string, HTMLElement[]>();
    for (const el of letters) {
      const k = el.dataset.i ?? "";
      groups.set(k, [...(groups.get(k) ?? []), el]);
      el.style.transition = "translate 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), rotate 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)";
    }

    let frame = 0;
    let px = 0;
    let py = 0;
    let inside = false;

    const apply = () => {
      frame = 0;
      for (const els of groups.values()) {
        const r = els[0].getBoundingClientRect();
        const dx = px - (r.left + r.width / 2);
        const dy = py - (r.top + r.height / 2);
        const s = inside ? Math.max(0, 1 - Math.hypot(dx, dy) / REACH) : 0;
        const k = s * s * (3 - 2 * s); // smoothstep
        const lean = Math.max(-1, Math.min(1, dx / (r.width || 1))) * LEAN * k;
        for (const el of els) {
          el.style.translate = `0 ${(-LIFT * k).toFixed(1)}px`;
          el.style.rotate = `${lean.toFixed(2)}deg`;
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      inside = true;
      schedule();
    };
    const leave = () => {
      inside = false;
      schedule();
    };

    scope.addEventListener("pointermove", move);
    scope.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      scope.removeEventListener("pointermove", move);
      scope.removeEventListener("pointerleave", leave);
    };
  }, [scopeId]);

  return null;
}

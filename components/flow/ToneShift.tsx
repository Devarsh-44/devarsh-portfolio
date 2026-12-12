"use client";

import { useEffect } from "react";

/**
 * Turns the home page from the dark desk to paper once Beliefs reaches the
 * upper part of the screen, and back when you scroll above it. It only flips
 * html[data-tone]; the colours (and their 0.9s cross-fade) live in globals.css.
 * Renders nothing; cleans up when leaving the page.
 */
export function ToneShift({ targetId }: { targetId: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const root = document.documentElement;
    let frame = 0;

    const check = () => {
      frame = 0;
      const paper = el.getBoundingClientRect().top < window.innerHeight * 0.6;
      root.dataset.tone = paper ? "paper" : "dark";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      delete root.dataset.tone;
    };
  }, [targetId]);

  return null;
}

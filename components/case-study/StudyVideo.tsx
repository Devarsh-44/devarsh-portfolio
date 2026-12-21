"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * A silent walkthrough video with the browser's own controls. It plays while
 * on screen and pauses when scrolled away. With reduced motion or without
 * JavaScript it stays on its poster until the visitor presses play.
 */
export function StudyVideo({
  src,
  poster,
  label,
  width,
  height,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    // Once the visitor pauses it, scrolling must not start it again.
    let stopped = false;
    let visible = false;
    const onPause = () => {
      if (visible && !video.ended) stopped = true;
    };
    const onPlay = () => {
      stopped = false;
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) video.pause();
        else if (!stopped) video.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    watch.observe(video);
    return () => {
      watch.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, [reduce]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      controls
      muted
      loop
      playsInline
      preload="none"
      className="block h-auto w-full"
    />
  );
}

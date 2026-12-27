"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { orbaltStudy } from "@/content";
import type { createOrb } from "./orbEngine";

const PATCH = 2;

/**
 * The orb from Orbalt: drag to turn it, or press a state to see how the app
 * says it. The drawing code loads when the orb is about to scroll into view.
 * `plate` is the version for a project card. Without WebGL or JavaScript a
 * picture stands in; under reduced motion the orb is still and only recolours.
 */
export function OrbaltOrb({
  copy,
  plate = false,
  className = "",
}: {
  copy: typeof orbaltStudy.orb;
  plate?: boolean;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const orb = useRef<ReturnType<typeof createOrb>>(null);
  const [at, setAt] = useState(0);
  const [ready, setReady] = useState(false);
  const [plain, setPlain] = useState(false);
  const state = copy.states[at];

  useEffect(() => {
    let gone = false;
    const load = () =>
      import("./orbEngine")
        .then((m) => {
          if (gone || !canvas.current || !label.current) return;
          orb.current = m.createOrb(canvas.current, label.current, {
            // The engine has seven areas; here they carry no names.
            agents: Array.from({ length: 7 }, () => ({ name: "", tint: copy.colours.bright })),
            colours: { ...copy.colours, failing: copy.colours.bright },
            nameless: true,
            onPick: () => {},
            onLost: () => setPlain(true),
          });
          if (orb.current) setReady(true);
          else setPlain(true);
        })
        .catch(() => setPlain(true));
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        load();
      },
      { rootMargin: "400px" },
    );
    if (canvas.current) near.observe(canvas.current);
    return () => {
      gone = true;
      near.disconnect();
      orb.current?.destroy();
      orb.current = null;
    };
  }, [copy]);

  useEffect(() => {
    orb.current?.set({
      focus: state.id === "working" ? PATCH : null,
      failing: null,
      rough: state.id === "calm" || state.id === "done" ? 0.4 : 0.65,
      tone: state.tone,
    });
  }, [state, ready]);

  const picture = (
    <Image src={copy.still.src} alt={copy.still.alt} width={copy.still.width} height={copy.still.height} sizes="480px" className="h-auto w-full rounded-xl" />
  );
  const root = plate ? `flex flex-col items-center justify-center overflow-hidden rounded-xl bg-ink p-4 ${className}` : className;
  if (plain) return <div className={root}>{picture}</div>;

  const pill = (on: boolean) => {
    const size = plate ? "px-3 text-xs" : "px-4 text-sm";
    const look = plate
      ? on ? "border-paper bg-paper text-ink" : "border-paper/30 text-paper hover:border-paper"
      : on ? "border-chalk bg-chalk text-canvas" : "border-chalk/30 text-chalk hover:border-chalk";
    return `inline-flex min-h-11 items-center rounded-full border font-mono transition-colors ${size} ${look}`;
  };

  return (
    <div className={root}>
      <div className={`relative mx-auto aspect-square w-full ${plate ? "max-w-[21rem]" : "max-w-[30rem]"}`} aria-hidden>
        <canvas ref={canvas} className="size-full cursor-grab touch-pan-y select-none active:cursor-grabbing" />
        <span ref={label} className="hidden" />
      </div>
      <noscript>{picture}</noscript>
      <p
        aria-live="polite"
        className={plate ? "min-h-10 text-center text-sm text-paper" : "mx-auto min-h-12 max-w-sm text-center text-chalk-muted"}
      >
        {state.say}
      </p>
      <div role="group" aria-label={copy.groupLabel} className={`flex flex-wrap justify-center gap-2 ${plate ? "mt-1" : "mt-4"}`}>
        {copy.states.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === at} className={pill(i === at)} onClick={() => setAt(i)}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

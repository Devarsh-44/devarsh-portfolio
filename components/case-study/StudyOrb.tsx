"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { tailraceStudy } from "@/content";
import type { createOrb } from "./orbEngine";

/**
 * The working orb from Tailrace: drag to turn it, tap an area to name its
 * agent, or use the buttons, which do the same from the keyboard. The drawing
 * code loads when the orb is about to scroll into view. `plate` is the version
 * for a project card: a dark panel, with the status read out only. Without WebGL or JavaScript a picture stands in.
 */
export function StudyOrb({
  copy,
  plate = false,
  className = "",
}: {
  copy: typeof tailraceStudy.orb;
  plate?: boolean;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const orb = useRef<ReturnType<typeof createOrb>>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [failing, setFailing] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    let gone = false;
    const load = () => import("./orbEngine")
      .then((m) => {
        if (gone || !canvas.current || !label.current) return;
        orb.current = m.createOrb(canvas.current, label.current, {
          agents: copy.agents,
          colours: copy.colours,
          onPick: (area) => setFocus((now) => (now === area ? null : area)),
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
    orb.current?.set({ focus, failing, rough: failing === null ? 0.3 : 0.5 });
  }, [focus, failing, ready]);

  const picture = <Image src={copy.still.src} alt={copy.still.alt} width={870} height={840} sizes="480px" className="h-auto w-full rounded-xl" />;
  const root = plate ? `flex flex-col items-center justify-center overflow-hidden rounded-xl bg-ink p-4 ${className}` : className;
  if (plain) return <div className={root}>{picture}</div>;

  const say =
    failing !== null && (focus === null || focus === failing)
      ? `${copy.agents[failing].name} ${copy.failing}`
      : focus !== null
        ? `${copy.picked} ${copy.agents[focus].name}.`
        : copy.idle;
  const pill = `inline-flex min-h-11 items-center rounded-full border font-mono transition-colors ${
    plate ? "border-paper/30 px-4 text-xs text-paper hover:border-paper" : "border-chalk/30 px-5 text-sm text-chalk hover:border-chalk"
  }`;

  return (
    <div className={root}>
      <div className={`relative mx-auto aspect-square w-full ${plate ? "max-w-[24rem]" : "max-w-[30rem]"}`} aria-hidden>
        <canvas ref={canvas} className="size-full cursor-grab touch-pan-y select-none active:cursor-grabbing" />
        <span
          ref={label}
          className="pointer-events-none absolute left-1/2 top-1/2 whitespace-nowrap rounded-full bg-paper px-4 py-2 text-sm text-ink opacity-0 transition-opacity duration-200"
        />
      </div>
      <noscript>{picture}</noscript>
      <p aria-live="polite" className={plate ? "sr-only" : "mx-auto min-h-12 max-w-sm text-center text-chalk-muted"}>
        {say}
      </p>
      <div className={`flex flex-wrap justify-center ${plate ? "mt-1 gap-2" : "mt-4 gap-3"}`}>
        <button type="button" className={pill} onClick={() => setFailing(failing === null ? (focus ?? copy.firstToFail) : null)}>
          {failing === null ? copy.breakLabel : copy.fixLabel}
        </button>
        <button
          type="button"
          className={pill}
          onClick={() => setFocus(focus === null ? 0 : focus + 1 < copy.agents.length ? focus + 1 : null)}
        >
          {copy.nextLabel}
        </button>
      </div>
    </div>
  );
}

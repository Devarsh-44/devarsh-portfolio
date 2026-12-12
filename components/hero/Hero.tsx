import type { CSSProperties } from "react";
import { hero, site } from "@/content";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroClouds } from "./HeroClouds";
import { HeroScroll } from "./HeroScroll";
import { HeroWordmark } from "./HeroWordmark";
import { LetterMagnet } from "./LetterMagnet";
import { LocalTime } from "./LocalTime";
import { RotatingWord } from "./RotatingWord";

/**
 * The hero: DEVARSH set huge across the middle, with four small illustrated
 * Devarshes on its letters. The name runs along the top; the pitch and calls
 * to action along the bottom. All text is server-rendered; motion only moves
 * things that are already there.
 */
export function Hero() {
  return (
    <section id="top" className="relative">
      <LetterMagnet scopeId="top" />
      <HeroScroll stage={
          <>
            <HeroClouds />
            <HeroWordmark text={hero.wordmark} figures={hero.figures} />
          </>
        }>
        <div className="absolute inset-0 mx-auto flex max-w-6xl flex-col px-4 pb-20 pt-24 sm:px-8 sm:pt-32 lg:pb-12">
          {/* The nav already shows the name and the way to the work, so the
              page's one h1 is kept for screen readers and search only. */}
          <h1 className="sr-only">
            {site.name}, {site.role}
          </h1>

          {/* Below the word: tagline on the left, pitch and actions on the right. */}
          <div className="hero-copy mt-auto grid gap-x-12 md:grid-cols-[1fr_minmax(0,26rem)] md:items-end">
            <p
              className="hero-rise font-serif text-3xl leading-tight text-chalk sm:text-4xl lg:text-5xl"
              style={{ "--d": "0.95s" } as CSSProperties}
            >
              {hero.taglineLead} <RotatingWord words={hero.taglineWords} />
            </p>

            <div
              className="hero-rise mt-3 md:mt-0"
              style={{ "--d": "1.05s" } as CSSProperties}
            >
              <p className="mb-5 text-sm leading-relaxed text-chalk-muted sm:text-base">{hero.pitch}</p>
              <Magnetic strength={0.35}>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
                >
                  {hero.secondaryCta}
                </a>
              </Magnetic>
              <p className="mt-5 flex flex-wrap items-center gap-x-2 font-mono text-sm text-chalk-muted">
                <span className="inline-block size-2 rounded-full bg-accent" aria-hidden />
                <span>{site.location}</span>
                <span aria-hidden>·</span>
                <span>{site.timeZoneLabel}</span>
                <LocalTime timeZone={site.timeZone} fallback={site.timeZoneOffset} />
              </p>
            </div>
          </div>
        </div>
      </HeroScroll>
    </section>
  );
}

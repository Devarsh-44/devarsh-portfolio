"use client";

import { useState } from "react";
import { caseStudies, caseStudiesPage as c, studyIndex } from "@/content";
import { StudyClosing } from "@/components/case-study/StudyClosing";
import { StudyHeader } from "@/components/case-study/StudyHeader";
import { ScrollThread } from "@/components/flow/ScrollThread";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { DrawnUnderline } from "@/components/ui/DrawnUnderline";
import { Footer } from "@/components/ui/Footer";
import { Magnetic } from "@/components/ui/Magnetic";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal, RevealItem, RevealList } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { DeckMedia } from "@/components/work/DeckMedia";
import { TechTags } from "@/components/work/TechTags";

type Filter = keyof typeof c.filters;
const wrap = "mx-auto max-w-6xl px-4 sm:px-8";

/**
 * The case studies index, in the home page's language: a big hero over a
 * drifting backdrop word, simple filter pills, then one image-led row per
 * study (preview plate beside its story, alternating sides), the pen line
 * down the side, and the same closing line as the home page.
 */
export default function CaseStudiesIndexPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? caseStudies : caseStudies.filter((s) => s.category === filter);
  const count = (f: Filter) => (f === "all" ? caseStudies.length : caseStudies.filter((s) => s.category === f).length);

  return (
    <div className="min-h-screen text-chalk">
      <StudyHeader current={c.crumb} />

      <main className="relative overflow-x-clip">
        <ScrollThread />

        <section className={`${wrap} pb-16 pt-16 sm:pb-20 sm:pt-24`}>
          <div className="relative max-w-4xl">
            <SectionBackdrop word={c.backdrop} />
            <h1 className="font-serif text-4xl leading-tight sm:text-6xl">{c.heading}</h1>
            <DrawnUnderline className="w-52" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-2xl leading-relaxed text-chalk-muted sm:text-lg">{c.lead}</p>
            </Reveal>
          </div>

          <RevealList as="dl" className="mt-12 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {c.facts.map((f) => (
              <RevealItem as="div" key={f.label}>
                <dt className="font-mono text-[0.7rem] uppercase tracking-wider text-chalk-muted">{f.label}</dt>
                <dd className="mt-1.5 text-sm font-medium text-chalk">{f.value}</dd>
              </RevealItem>
            ))}
          </RevealList>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
            <div role="group" aria-label={c.filtersLabel} className="flex flex-wrap gap-2">
              {(Object.keys(c.filters) as Filter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`min-h-11 rounded-full px-4 font-mono text-xs transition-colors ${
                    filter === f
                      ? "bg-accent text-ink"
                      : "border border-chalk/25 text-chalk-muted hover:border-chalk/60 hover:text-chalk"
                  }`}
                >
                  {c.filters[f]} ({count(f)})
                </button>
              ))}
            </div>
            <p className="font-mono text-xs text-chalk-muted" aria-live="polite">
              {c.showing} {shown.length} {c.of} {caseStudies.length}
            </p>
          </div>
        </section>

        <section className={`${wrap} py-12 sm:py-20`}>
          <div className="space-y-24 md:space-y-32">
            {shown.map((s, i) => {
              const flip = i % 2 === 1;
              const cta = (
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5">
                  {s.ctaLabel} <span aria-hidden>{s.isExternal ? "↗" : "→"}</span>
                </span>
              );
              return (
                <article key={s.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                  <Reveal y={40} className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                    <Parallax distance={20}>
                      <div className="rounded-[22px] bg-paper p-2 shadow-2xl shadow-black/40 transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:p-3">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                          <DeckMedia slug={s.slug} media={studyIndex.media} sizes="(min-width: 768px) 640px, 100vw" />
                        </div>
                      </div>
                    </Parallax>
                  </Reveal>

                  <Reveal delay={0.12} className="md:col-span-5">
                    <h2 className="font-serif text-3xl leading-tight text-chalk sm:text-4xl">{s.title}</h2>
                    <p className="mt-2 text-chalk-muted">{s.subtitle}</p>
                    <ul className="mt-5 space-y-3 leading-relaxed text-chalk-muted">
                      {s.summary.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                      {s.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-chalk-muted">{m.label}</dt>
                          <dd className="mt-0.5 font-serif text-lg text-chalk">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-6">
                      <TechTags items={s.stack} tone="page" />
                    </div>
                    <div className="mt-7">
                      <Magnetic strength={0.35}>
                        {s.isExternal ? (
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block">
                            {cta}
                          </a>
                        ) : (
                          <TransitionLink href={s.href} className="inline-block">
                            {cta}
                          </TransitionLink>
                        )}
                      </Magnetic>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </section>

        <StudyClosing subject={c.closingSubject} back={c.back} backHref="/" />
      </main>

      <Footer />
    </div>
  );
}

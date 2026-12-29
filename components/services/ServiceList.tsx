"use client";

import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ServiceItem } from "@/content";
import { Magnetic } from "@/components/ui/Magnetic";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { RevealItem, RevealList } from "@/components/ui/Reveal";
import { TransitionLink } from "@/components/transition/TransitionLink";

const EASE = { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const };

function ServiceSheet({
  service,
  deliverablesLabel,
  seenInLabel,
  pageLinkLabel,
  ctaLabel,
  chatLabel,
  bookingHref,
  showTitle = true,
}: {
  service: ServiceItem;
  deliverablesLabel: string;
  seenInLabel: string;
  pageLinkLabel: string;
  ctaLabel: string;
  chatLabel: string;
  bookingHref: string;
  /** Off in the phone sheet, which opens right under the row that already shows the title. */
  showTitle?: boolean;
}) {
  return (
    <div className="rounded-[22px] border-[3px] border-accent bg-paper-grid p-6 text-ink shadow-[0_26px_60px_-22px_rgb(0_0_0/0.95)] sm:p-8">
      <MonoLabel className="text-accent">{deliverablesLabel}</MonoLabel>

      {showTitle && (
        <h3 className="mt-2 font-serif text-2xl leading-snug text-ink sm:text-[1.7rem]">
          {service.title}
        </h3>
      )}

      <ul className={`${showTitle ? "mt-5" : "mt-3"} divide-y divide-dashed divide-accent/60 border-y border-dashed border-accent/60`}>
        {service.deliverables.map((d) => (
          <li key={d} className="flex items-center gap-3 py-3 text-base text-ink">
            <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{d}</span>
          </li>
        ))}
      </ul>

      <p className="mt-5 border-l-2 border-accent pl-4 font-serif text-base leading-snug text-ink">
        {service.outcome}
      </p>

      <div className="mt-5">
        <span className="block font-mono text-xs text-ink-soft">{seenInLabel}</span>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {service.seenIn.map((work) => (
            <li key={work.label}>
              <TransitionLink
                href={work.href}
                className="inline-flex min-h-8 items-center rounded border border-ink-soft/30 px-2 font-mono text-xs text-ink-soft transition-colors hover:border-accent hover:text-accent"
              >
                {work.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Magnetic strength={0.3}>
          <a
            href={bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            {ctaLabel} <span aria-hidden>→</span>
          </a>
        </Magnetic>
        <TransitionLink
          href={`/services/${service.slug}`}
          className="inline-flex items-center border-b-2 border-accent pb-0.5 font-mono text-sm font-medium text-ink hover:text-accent"
        >
          {pageLinkLabel} <span aria-hidden className="ml-1">→</span>
        </TransitionLink>
        <a
          href="#contact"
          className="inline-flex items-center border-b-2 border-ink-soft/40 pb-0.5 font-mono text-sm text-ink-soft hover:text-accent"
        >
          {chatLabel}
        </a>
      </div>
    </div>
  );
}

/**
 * Quiet services index matching StudyIndex + WorkRow: plain editorial rows on
 * the left paired with a sticky cream graph-paper specification sheet on the
 * right (inline sheet on mobile).
 */
export function ServiceList({
  items,
  deliverablesLabel,
  seenInLabel,
  pageLinkLabel,
  ctaLabel,
  chatLabel,
  bookingHref,
}: {
  items: readonly ServiceItem[];
  deliverablesLabel: string;
  seenInLabel: string;
  pageLinkLabel: string;
  expandLabel: string;
  collapseLabel: string;
  ctaLabel: string;
  chatLabel: string;
  bookingHref: string;
}) {
  const reduce = useReducedMotion();
  const still = Boolean(reduce);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex] ?? items[0];
  const t = still ? { duration: 0.01 } : EASE;

  return (
    <div className="grid gap-10 md:grid-cols-[1.05fr_1fr] md:gap-12">
      <RevealList as="ol" className="border-b border-chalk/15">
        {items.map((item, i) => {
          const on = i === activeIndex;
          return (
            <RevealItem key={item.id}>
              <div className="border-t border-chalk/15">
                <button
                  type="button"
                  aria-pressed={on}
                  onPointerEnter={(e: PointerEvent) => {
                    if (e.pointerType === "mouse") setActiveIndex(i);
                  }}
                  onFocus={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                  className="group flex w-full items-baseline justify-between gap-4 py-6 text-left outline-offset-4"
                >
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block font-serif text-2xl leading-snug transition-colors duration-300 sm:text-[1.7rem] ${
                        on ? "text-chalk" : "text-chalk/70 group-hover:text-chalk"
                      }`}
                    >
                      {item.title}
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-chalk-muted">
                      {item.description}
                    </p>
                  </div>

                  <span
                    aria-hidden
                    className={`shrink-0 font-mono text-accent transition-transform duration-300 ${
                      on ? "translate-x-0" : "-translate-x-2"
                    }`}
                  >
                    →
                  </span>
                </button>

                {/* Always in the HTML, hidden when closed, so search engines find every service page link. */}
                <div hidden={!on} className="pb-6 md:hidden">
                  <ServiceSheet
                    service={item}
                    deliverablesLabel={deliverablesLabel}
                    seenInLabel={seenInLabel}
                    pageLinkLabel={pageLinkLabel}
                    ctaLabel={ctaLabel}
                    chatLabel={chatLabel}
                    bookingHref={bookingHref}
                    showTitle={false}
                  />
                </div>
              </div>
            </RevealItem>
          );
        })}
      </RevealList>

      <div className="hidden md:block">
        <div className="sticky top-24">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={still ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={still ? undefined : { opacity: 0, y: -8 }}
              transition={t}
            >
              <ServiceSheet
                service={active}
                deliverablesLabel={deliverablesLabel}
                seenInLabel={seenInLabel}
                pageLinkLabel={pageLinkLabel}
                ctaLabel={ctaLabel}
                chatLabel={chatLabel}
                bookingHref={bookingHref}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

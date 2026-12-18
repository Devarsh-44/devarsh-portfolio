import { contact, lookFor } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Checklist } from "./Checklist";
import { ClosingWord } from "./ClosingWord";

/**
 * Contact: the checklist sheet, then the closing line in the hero's display
 * face, which bookends the page and is itself the email link.
 */
export function LookForCard() {
  return (
    <section id="contact" className="px-4 py-24 sm:px-8 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal y={40}>
          <div className="rounded-[28px] bg-paper p-6 text-ink shadow-2xl shadow-ink/15 ring-1 ring-ink/10 sm:p-10 md:p-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <SectionHeader index={6} eyebrow={lookFor.eyebrow} heading={lookFor.heading} backdrop={false} />
              {lookFor.draft && (
                <span className="rotate-[-3deg] rounded border border-accent px-2 py-0.5 font-mono text-xs font-medium uppercase tracking-widest text-ink-soft">
                  Draft
                </span>
              )}
            </div>

            <Checklist
              items={lookFor.items}
              email={contact.email}
              subject={lookFor.subject}
              cta={lookFor.cta}
              hint={lookFor.ctaHint}
              progressLabel={lookFor.progress}
              booking={{
                href: contact.booking,
                label: lookFor.bookCta,
                meta: lookFor.bookMeta,
                ariaLabel: lookFor.bookLabel,
              }}
            />
          </div>
        </Reveal>

        <div className="mt-24 sm:mt-32">
          <ClosingWord text={lookFor.closing} href={`mailto:${contact.email}`} label={lookFor.closingLabel} />
        </div>
      </div>
    </section>
  );
}

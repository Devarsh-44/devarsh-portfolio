import { contact, lookFor } from "@/content";
import { ClosingWord } from "@/components/contact/ClosingWord";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { Magnetic } from "@/components/ui/Magnetic";

/**
 * The end of every case study, the same as the end of the home page: the
 * closing line in the display face as the email link (with a subject for this
 * study), paired with a direct Book a Call CTA and a quiet way back to the list.
 */
export function StudyClosing({
  subject,
  back,
  backHref = "/case-studies",
}: {
  subject: string;
  back: string;
  backHref?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-28 pt-16 sm:px-8 sm:pb-36">
      <ClosingWord
        text={lookFor.closing}
        href={`mailto:${contact.email}?subject=${encodeURIComponent(subject)}`}
        label={lookFor.closingLabel}
      />
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Magnetic strength={0.25}>
          <a
            href={contact.booking}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={lookFor.bookLabel}
            title={lookFor.bookMeta}
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-accent px-6 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4 shrink-0 transition-transform duration-300 ease-out group-hover:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
              fill="none"
              aria-hidden
            >
              <rect x="3" y="5" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="2" />
              <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="m9 15 2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {lookFor.bookCta}
          </a>
        </Magnetic>
        <TransitionLink
          href={backHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-chalk/30 px-5 font-mono text-sm text-chalk transition-colors hover:border-chalk"
        >
          <span aria-hidden>←</span> {back}
        </TransitionLink>
      </div>
    </section>
  );
}

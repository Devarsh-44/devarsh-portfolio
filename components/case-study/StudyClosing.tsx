import { contact, lookFor } from "@/content";
import { ClosingWord } from "@/components/contact/ClosingWord";
import { TransitionLink } from "@/components/transition/TransitionLink";

/**
 * The end of every case study, the same as the end of the home page: the
 * closing line in the display face as the email link (with a subject for this
 * study), and a quiet way back to the list.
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
      <TransitionLink
        href={backHref}
        className="mt-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-chalk/30 px-5 font-mono text-sm text-chalk transition-colors hover:border-chalk"
      >
        <span aria-hidden>←</span> {back}
      </TransitionLink>
    </section>
  );
}

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * A case-study section header, the same as the home page's: word-reveal heading, drawn underline and the giant drifting section name,
 * with an optional intro paragraph that fades up after it.
 */
export function StudyHead({
  n,
  eyebrow,
  heading,
  intro,
}: {
  n: number;
  eyebrow: string;
  heading: string;
  intro?: string;
}) {
  return (
    <div>
      <SectionHeader index={n} eyebrow={eyebrow} heading={heading} />
      {intro && (
        <Reveal delay={0.15} className="mt-6 max-w-2xl">
          <p className="leading-relaxed text-chalk-muted sm:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

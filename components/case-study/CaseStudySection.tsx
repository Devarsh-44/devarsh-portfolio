import { caseStudies, caseStudiesSection } from "@/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { StudyIndex } from "./StudyIndex";

/**
 * Home-page case studies: section header plus the study index.
 */
export function CaseStudySection() {
  return (
    <section id="case-studies" className="px-4 py-24 sm:px-8 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index={3}
          eyebrow={caseStudiesSection.eyebrow}
          heading={caseStudiesSection.heading}
          aside={
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <p className="text-chalk-muted">{caseStudiesSection.intro}</p>
              <TransitionLink
                href="/case-studies"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
              >
                <span>
                  {caseStudiesSection.viewAllLabel} ({caseStudies.length})
                </span>
                <span aria-hidden>→</span>
              </TransitionLink>
            </div>
          }
        />

        <Reveal delay={0.15} y={28} className="mt-14">
          <StudyIndex studies={caseStudies} />
        </Reveal>
      </div>
    </section>
  );
}

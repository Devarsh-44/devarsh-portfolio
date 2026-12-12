import { projects, work } from "@/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkRow } from "./WorkRow";

/**
 * Selected work as image-led rows on the page: the featured projects
 * alternate sides at full size, the smaller ones pair up underneath. No boxed
 * cards; the pictures carry the section.
 */
export function Work() {
  const featured = projects.filter((p) => p.tier === "featured");
  const small = projects.filter((p) => p.tier === "small");

  return (
    <section id="work" className="px-4 py-24 sm:px-8 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index={2}
          eyebrow={work.eyebrow}
          heading={work.heading}
          aside={<p className="text-chalk-muted">{work.intro}</p>}
        />

        <div className="mt-16 space-y-24 md:space-y-32">
          {featured.map((p, i) => (
            <WorkRow key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-24 grid gap-16 md:mt-32 md:grid-cols-2 md:gap-12">
          {small.map((p) => (
            <WorkRow key={p.slug} project={p} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

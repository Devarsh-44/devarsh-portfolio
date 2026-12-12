import { about } from "@/content";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal, RevealItem, RevealList } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Polaroid } from "./Polaroid";

export function About() {
  return (
    <section id="about" className="px-4 py-24 sm:px-8 sm:py-32 lg:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[auto_1fr] md:gap-16">
        <Parallax distance={36} turn={1.5} className="pt-4">
          <Polaroid
            src={about.portrait.src}
            alt={about.portrait.alt}
            caption={about.portrait.caption}
            note={about.portrait.note}
          />
        </Parallax>

        <div>
          <SectionHeader index={1} eyebrow={about.eyebrow} heading={about.heading} />

          <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-chalk-muted">
            {about.summary.map((p, i) => (
              <Reveal key={p} delay={0.1 + i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <RevealList className="mt-8 flex flex-wrap gap-2">
            {about.focus.map((f) => (
              <RevealItem
                key={f}
                className="rounded-full border border-accent px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-chalk"
              >
                {f}
              </RevealItem>
            ))}
          </RevealList>

          <RevealList as="dl" className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {about.skills.map((s) => (
              <RevealItem as="div" key={s.group} className="border-t border-canvas-grid pt-3">
                <dt>
                  <MonoLabel className="text-chalk-muted">{s.group}</MonoLabel>
                </dt>
                <dd className="mt-1.5 text-chalk">{s.items.join(" · ")}</dd>
              </RevealItem>
            ))}
          </RevealList>
        </div>
      </div>
    </section>
  );
}

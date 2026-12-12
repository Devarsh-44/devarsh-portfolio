import type { Metadata } from "next";
import Image from "next/image";
import { StudyClosing } from "@/components/case-study/StudyClosing";
import { StudyHeader } from "@/components/case-study/StudyHeader";
import { ScrollThread } from "@/components/flow/ScrollThread";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { Footer } from "@/components/ui/Footer";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal, RevealItem, RevealList } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { DrawnUnderline } from "@/components/ui/DrawnUnderline";
import { TechTags } from "@/components/work/TechTags";
import { contact, site, tessraStudy as s } from "@/content";

export const metadata: Metadata = {
  title: s.meta.title,
  description: s.meta.description,
  openGraph: {
    title: s.meta.title,
    description: s.meta.description,
    url: `${site.url}/case-studies/tessra`,
    type: "article",
  },
};

const wrap = "mx-auto max-w-6xl px-4 sm:px-8";
const plate = "rounded-[22px] bg-paper p-2 shadow-2xl shadow-black/40 sm:p-3";

/** Tessra case study: the brief, four numbers, five decisions with the drawings, and an honest status. */
export default function TessraCaseStudyPage() {
  return (
    <div className="min-h-screen text-chalk">
      <StudyHeader parent={s.crumbParent} current={s.crumb} />

      <main className="relative overflow-x-clip">
        <ScrollThread />
        {/* Hero: the claim, the facts, and the live site as the picture */}
        <section className={`${wrap} pb-20 pt-14 sm:pb-28 sm:pt-20`}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="font-display text-6xl leading-none tracking-tight sm:text-8xl">Tessra</h1>
              <p className="mt-6 font-serif text-2xl leading-snug sm:text-3xl">{s.hero.heading}</p>
              <DrawnUnderline className="w-52" />
              <p className="mt-6 max-w-xl leading-relaxed text-chalk-muted sm:text-lg">{s.hero.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={s.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
                >
                  {s.hero.liveCta} <span aria-hidden>↗</span>
                </a>
                <a
                  href={s.studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-chalk/30 px-5 font-mono text-sm text-chalk transition-colors hover:border-chalk"
                >
                  {s.hero.studioCta} <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
            <Reveal y={40} className="lg:col-span-6">
              <Parallax distance={20}>
                <div className={plate}>
                  <div className="overflow-hidden rounded-xl">
                    <Image
                      src={s.hero.image.src}
                      alt={s.hero.image.alt}
                      width={1568}
                      height={744}
                      priority
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              </Parallax>
            </Reveal>
          </div>

          <RevealList as="dl" className="mt-16 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.hero.meta.map((m) => (
              <RevealItem as="div" key={m.label}>
                <dt className="font-mono text-[0.7rem] uppercase tracking-wider text-chalk-muted">{m.label}</dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug text-chalk">{m.value}</dd>
              </RevealItem>
            ))}
          </RevealList>
        </section>

        {/* The numbers, set as big as the hero wordmark's face */}
        <section className={`${wrap} py-20 sm:py-28`}>
          <SectionHeader index={1} eyebrow={s.numbers.eyebrow} heading={s.numbers.heading} />
          <RevealList className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {s.numbers.items.map((n) => (
              <RevealItem key={n.label}>
                <p className="font-display text-6xl leading-none text-accent sm:text-7xl lg:text-8xl">{n.value}</p>
                <p className="mt-4 font-serif text-xl text-chalk">{n.label}</p>
                <p className="mt-1 max-w-sm text-chalk-muted">{n.note}</p>
              </RevealItem>
            ))}
          </RevealList>
        </section>

        {/* The brief in three beats */}
        <section className={`${wrap} py-20 sm:py-28`}>
          <RevealList className="grid gap-10 md:grid-cols-3">
            {s.brief.map((b) => (
              <RevealItem key={b.label} className="border-l-2 border-accent pl-5">
                <h2 className="font-serif text-xl text-chalk">{b.label}</h2>
                <p className="mt-3 leading-relaxed text-chalk-muted">{b.body}</p>
              </RevealItem>
            ))}
          </RevealList>
        </section>

        {/* Five decisions: text beside the drawings, alternating sides */}
        <section className={`${wrap} py-20 sm:py-28`}>
          <SectionHeader index={2} eyebrow={s.chapters.eyebrow} heading={s.chapters.heading} />
          <ol className="mt-16 space-y-24 sm:space-y-32">
            {s.chapters.items.map((c, i) => {
              const images = "images" in c ? c.images : undefined;
              const flip = i % 2 === 1;
              return (
                <li key={c.title} className={`grid items-center gap-10 ${images ? "lg:grid-cols-12" : ""}`}>
                  <Reveal className={images ? `lg:col-span-5 ${flip ? "lg:order-2" : ""}` : "max-w-3xl"}>
                    <SplitHeading text={c.title} className="font-serif text-3xl leading-tight text-chalk sm:text-4xl" />
                    <p className="mt-5 leading-relaxed text-chalk-muted sm:text-lg">{c.body}</p>
                  </Reveal>
                  {images && (
                    <div className={`grid gap-5 lg:col-span-7 ${images.length > 1 ? "sm:grid-cols-2" : ""}`}>
                      {images.map((img, j) => (
                        <Reveal key={img.src} y={36} delay={0.1 + j * 0.12}>
                          <Parallax distance={16 + j * 10}>
                            <div className={plate}>
                              <div className="overflow-hidden rounded-xl">
                                <Image
                                  src={img.src}
                                  alt={img.alt}
                                  width={1004}
                                  height={975}
                                  sizes="(min-width: 1024px) 640px, 100vw"
                                  className="h-auto w-full"
                                />
                              </div>
                            </div>
                          </Parallax>
                        </Reveal>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        {/* Honest status */}
        <section className={`${wrap} py-20 sm:py-28`}>
          <SectionHeader index={3} eyebrow={s.status.eyebrow} heading={s.status.heading} />
          <Reveal delay={0.1} className="mt-8 max-w-2xl">
            <p className="leading-relaxed text-chalk-muted sm:text-lg">{s.status.body}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-chalk-muted">{s.status.stackLabel}</p>
            <div className="mt-2">
              <TechTags items={s.status.stack} tone="page" />
            </div>
          </Reveal>
        </section>

        <StudyClosing subject={s.cta.subject} back={s.cta.back} />
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudyClosing } from "@/components/case-study/StudyClosing";
import { StudyHead } from "@/components/case-study/StudyHead";
import { StudyHeader } from "@/components/case-study/StudyHeader";
import { ScrollThread } from "@/components/flow/ScrollThread";
import { pageMetadata } from "@/components/seo/pageMetadata";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { DrawnUnderline } from "@/components/ui/DrawnUnderline";
import { Footer } from "@/components/ui/Footer";
import { caseStudies, contact, servicePage as copy, servicePages, services, site } from "@/content";

const wrap = "mx-auto max-w-6xl px-4 sm:px-8";
const sheet = "rounded-[22px] bg-paper p-5 text-ink shadow-2xl shadow-black/40 sm:p-7";
const pill = "inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-mono text-sm";

/** The service card on the home page and its page copy, matched by id. */
function findService(slug: string) {
  const item = services.items.find((s) => s.slug === slug);
  const page = item && servicePages.find((p) => p.id === item.id);
  return item && page ? { item, page } : null;
}

// Only the five service slugs exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.items.filter((s) => servicePages.some((p) => p.id === s.id)).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const found = findService(slug);
  if (!found) return {};
  return pageMetadata({ ...found.page.meta, path: `/services/${slug}`, type: "website" });
}

/**
 * Tells Google what this page offers: a Service provided by Devarsh (the same
 * Person the home page describes), plus the breadcrumb trail. Only facts the
 * page itself shows.
 */
function ServiceJsonLd({ slug, name, description, serviceType }: { slug: string; name: string; description: string; serviceType: string }) {
  const url = `${site.url}/services/${slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType,
        description,
        url,
        provider: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
        areaServed: "Worldwide",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: site.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** One service page: what it is, who it's for, what you get, how it runs, the work that shows it, questions, and a way to book. */
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = findService(slug);
  if (!found) notFound();
  const { item, page } = found;
  const work = page.work
    .map((w) => caseStudies.find((c) => c.slug === w))
    .filter((c): c is (typeof caseStudies)[number] => Boolean(c));

  return (
    <div className="min-h-screen text-chalk">
      <ServiceJsonLd slug={slug} name={item.title} description={page.meta.description} serviceType={page.serviceType} />
      <StudyHeader parent={copy.crumbParent} current={page.crumb} parentHref="/#services" />

      <main className="relative overflow-x-clip">
        <ScrollThread />

        <section className="relative overflow-x-clip">
          <div className={`${wrap} pb-16 pt-14 sm:pb-20 sm:pt-20`}>
            <div className="max-w-3xl">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">{page.hero.eyebrow}</span>
              <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">{page.hero.heading}</h1>
              <DrawnUnderline className="w-52" />
              <p className="mt-6 text-base leading-relaxed text-chalk-muted sm:text-lg">{page.hero.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={contact.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${pill} bg-accent font-medium text-ink transition-transform hover:-translate-y-0.5`}
                >
                  {copy.bookCta} <span aria-hidden>↗</span>
                </a>
                {work.length > 0 && (
                  <a href="#work" className={`${pill} border border-chalk/30 text-chalk hover:border-chalk`}>
                    {copy.workCta} <span aria-hidden>↓</span>
                  </a>
                )}
              </div>
            </div>
            <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-5 border-t border-chalk/15 pt-6 sm:grid-cols-4">
              {copy.meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[0.7rem] uppercase tracking-wider text-chalk-muted">{m.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-chalk">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${wrap} py-16 sm:py-24`}>
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <StudyHead n={1} {...copy.sections.forWho} />
              <ul className="mt-8 space-y-4">
                {page.forWho.map((line) => (
                  <li key={line} className="flex gap-3 text-base leading-relaxed text-chalk">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <StudyHead n={2} {...copy.sections.deliverables} />
              <div className={`${sheet} mt-8`}>
                <ul className="divide-y divide-dashed divide-accent/60 border-y border-dashed border-accent/60">
                  {page.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 py-3 text-base text-ink">
                      <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-l-2 border-accent pl-4 font-serif text-base leading-snug text-ink">{item.outcome}</p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${wrap} py-16 sm:py-24`}>
          <StudyHead n={3} eyebrow={copy.sections.process.eyebrow} heading={copy.sections.process.heading} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.sections.process.steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-chalk/15 bg-canvas p-5">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-2 font-serif text-lg leading-snug text-chalk">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-chalk-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {work.length > 0 && (
          <section id="work" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
            <StudyHead n={4} {...copy.sections.work} />
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {work.map((study) => (
                <li key={study.slug}>
                  <TransitionLink
                    href={study.href}
                    className={`${sheet} group block h-full transition-transform hover:-translate-y-1`}
                  >
                    <span className="font-mono text-xs uppercase tracking-wider text-ink-soft">
                      {study.categoryLabel} · {study.year}
                    </span>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-ink">{study.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{study.subtitle}</p>
                    <span className="mt-4 inline-flex items-center gap-1 border-b-2 border-accent pb-0.5 font-mono text-sm font-medium text-ink group-hover:text-accent">
                      {study.ctaLabel} <span aria-hidden>→</span>
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={`${wrap} py-16 sm:py-24`}>
          <StudyHead n={5} {...copy.sections.faqs} />
          <dl className="mt-10 max-w-3xl divide-y divide-chalk/15 border-y border-chalk/15">
            {page.faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-serif text-lg leading-snug text-chalk">{f.q}</dt>
                <dd className="mt-2 text-base leading-relaxed text-chalk-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <StudyClosing subject={copy.closingSubject(item.title)} back={copy.backLabel} backHref="/#services" />
      </main>
      <Footer />
    </div>
  );
}

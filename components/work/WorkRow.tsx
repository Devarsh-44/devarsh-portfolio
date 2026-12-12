import type { Project } from "@/content";
import { work } from "@/content";
import { icons } from "@/components/ui/icons";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { TiltCard } from "@/components/hero/TiltCard";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProjectVisual } from "./ProjectVisual";
import { TechTags } from "./TechTags";

/**
 * One project, told as an image-led row on the page itself: a large picture
 * plate (the project's own screenshot or interactive visual) beside its story,
 * tools and links. Featured rows alternate sides; compact rows stack the
 * picture over the text. The plate drifts a little against the scroll and
 * the text fades up after it. All text is server-rendered.
 */
export function WorkRow({
  project,
  flip = false,
  compact = false,
}: {
  project: Project;
  flip?: boolean;
  compact?: boolean;
}) {
  const Arrow = icons.arrowUpRight;
  const studyExternal = project.study?.startsWith("http");

  const plate = (
    <Reveal y={40} className={compact ? "" : `md:col-span-7 ${flip ? "md:order-2" : ""}`}>
      <Parallax distance={compact ? 0 : 22}>
        <TiltCard max={compact ? 3 : 4}>
          <div className="group/plate rounded-[22px] bg-paper p-2 shadow-2xl shadow-black/40 transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:p-3">
            <ProjectVisual project={project} className={compact ? "min-h-52" : "min-h-64 md:min-h-[24rem]"} />
          </div>
        </TiltCard>
      </Parallax>
    </Reveal>
  );

  const story = (
    <Reveal delay={0.12} className={compact ? "mt-6" : "md:col-span-5"}>
      <h3 className={`font-serif leading-tight text-chalk ${compact ? "text-2xl" : "text-3xl sm:text-4xl"}`}>
        {project.title}
      </h3>

      <div className="mt-4 space-y-3 leading-relaxed text-chalk-muted">
        {(compact ? project.points.slice(0, 1) : project.points).map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {project.note && !compact && (
        <p className="mt-5 border-l-2 border-accent pl-4 font-serif text-base leading-snug text-chalk">
          {project.note}
        </p>
      )}

      <div className="mt-5">
        <TechTags items={project.stack} tone="page" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {project.study && (
          <Magnetic strength={0.35}>
          {studyExternal ? (
            <a
              href={project.study}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              {work.studyLabel} <span aria-hidden>↗</span>
            </a>
          ) : (
            <TransitionLink
              href={project.study}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              {work.studyLabel} <span aria-hidden>→</span>
            </TransitionLink>
          )}
          </Magnetic>
        )}
        {project.link &&
          (project.link.href.startsWith("http") ? (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-0.5 font-mono text-sm font-medium text-chalk hover:text-accent"
            >
              {project.link.cta ?? (project.link.href.includes("github.com") ? work.repoLabel : work.demoLabel)}
              <span className="sr-only">: {project.link.label}</span>
              <Arrow width={15} height={15} />
            </a>
          ) : (
            <TransitionLink
              href={project.link.href}
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-0.5 font-mono text-sm font-medium text-chalk hover:text-accent"
            >
              {project.link.label} <span aria-hidden>→</span>
            </TransitionLink>
          ))}
      </div>
    </Reveal>
  );

  if (compact) {
    return (
      <article>
        {plate}
        {story}
      </article>
    );
  }

  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
      {plate}
      {story}
    </article>
  );
}

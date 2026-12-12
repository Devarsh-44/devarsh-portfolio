import type { ReactNode } from "react";
import { DrawnUnderline } from "./DrawnUnderline";
import { Reveal } from "./Reveal";
import { SectionBackdrop } from "./SectionBackdrop";
import { SplitHeading } from "./SplitHeading";

/**
 * The one section header: a heading whose words rise in, the drawn underline,
 * and an optional aside on the right that fades up after it, over the giant
 * drifting section name. Left-aligned on every section. `index` is kept for
 * callers; no number is shown.
 */
export function SectionHeader({
  index,
  eyebrow,
  heading,
  aside,
  backdrop = true,
  className = "",
}: {
  index: number;
  eyebrow: string;
  heading: string;
  aside?: ReactNode;
  /** The giant drifting section name behind the header. Off inside sheets. */
  backdrop?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative flex flex-wrap items-end justify-between gap-x-10 gap-y-5 ${className}`}>
      {backdrop && <SectionBackdrop word={eyebrow.toUpperCase()} />}
      <div>
        <SplitHeading text={heading} className="font-serif text-4xl leading-tight sm:text-5xl" />
        <DrawnUnderline />
      </div>
      {aside && (
        <Reveal delay={0.35} className="max-w-xs">
          {aside}
        </Reveal>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { DoodlePop } from "@/components/nav/DoodlePop";
import type { DoodleName } from "@/components/nav/NavDoodle";
import { TransitionLink } from "@/components/transition/TransitionLink";

const footerLinkClass =
  "relative inline-flex min-h-11 items-center text-chalk-muted underline-offset-8 decoration-accent decoration-2 transition-colors hover:text-chalk hover:underline focus-visible:text-chalk focus-visible:underline";

/**
 * Interactive footer link matching NavItem: pops a spring-loaded line doodle
 * above the link on mouse hover or keyboard focus.
 */
export function FooterLink({
  href,
  label,
  doodle,
  tilt = -8,
  external = false,
  transition = false,
}: {
  href: string;
  label: string;
  doodle: DoodleName;
  tilt?: number;
  external?: boolean;
  transition?: boolean;
}) {
  const [active, setActive] = useState(false);

  const handlers = {
    className: footerLinkClass,
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(true);
    },
    onPointerLeave: () => setActive(false),
    onFocus: () => setActive(true),
    onBlur: () => setActive(false),
  };

  const inner = (
    <>
      <DoodlePop name={doodle} active={active} tilt={tilt} />
      {label}
    </>
  );

  if (transition) {
    return (
      <TransitionLink href={href} {...handlers}>
        {inner}
      </TransitionLink>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...handlers}
    >
      {inner}
    </a>
  );
}

import type { ReactNode } from "react";
import { lab } from "@/content";
import { RevealItem, RevealList } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BeamWipe, MagneticDot, SpringSwitch, StrokeDraw } from "./experiments";

type TileId = (typeof lab.tiles)[number]["id"];

function experiment(id: TileId, label: string): ReactNode {
  switch (id) {
    case "draw":
      return <StrokeDraw label={label} />;
    case "magnet":
      return <MagneticDot />;
    case "toggle":
      return <SpringSwitch label={label} />;
    case "wipe":
      return <BeamWipe label={label} />;
  }
}

/** Compact strip of the site's own micro-interactions. */
export function LabStrip() {
  return (
    <section id="lab" className="px-4 py-24 sm:px-8 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index={5}
          eyebrow={lab.eyebrow}
          heading={lab.heading}
          aside={<p className="text-chalk-muted">{lab.intro}</p>}
        />

        <RevealList className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {lab.tiles.map((tile, i) => (
            <RevealItem
              key={tile.id}
              className="rounded-2xl border border-chalk/15 bg-canvas p-2 pb-3"
            >
              {experiment(tile.id, `${tile.title}: ${tile.hint}`)}
              <div className="mt-3 px-2">
                <p className="font-mono text-xs text-chalk-muted">
                  0{i + 1} <span className="text-chalk">{tile.title}</span>
                </p>
                <p className="mt-0.5 text-sm text-chalk-muted">{tile.hint}</p>
              </div>
            </RevealItem>
          ))}
        </RevealList>
      </div>
    </section>
  );
}

import { beliefs } from "@/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScatterNotes } from "./ScatterNotes";

/** Beliefs: the notes that drop onto the page. The page turns to paper here. */
export function Beliefs() {
  return (
    <section id="beliefs" className="overflow-x-clip px-4 pb-40 pt-24 sm:px-8 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index={4} eyebrow={beliefs.eyebrow} heading={beliefs.heading} />
      </div>

      <div className="mt-16">
        <ScatterNotes notes={beliefs.notes} />
      </div>
    </section>
  );
}

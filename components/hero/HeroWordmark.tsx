import type { CSSProperties } from "react";
import Image from "next/image";

type Art = { src: string; width: number; height: number };
type Figures = { sit: Art; peek: Art; head: Art };

/**
 * Which small Devarsh lives on which letter, by index into the word.
 * - head: a sticker of his head stuck in the D's counter
 * - peek: head and shoulders looking over the E's flat top
 * - sit:  sitting on the letter's top edge, legs over the front
 * - notch: the same, mirrored, in the gap between the H's posts
 * Each pose is placed in the letter's own em units (`.hero-fig-*` in
 * globals.css), so it stays attached at every size and rides along when the
 * letter rises in or lifts toward the cursor.
 */
const POSES: Record<number, { kind: "head" | "peek" | "sit" | "notch"; art: keyof Figures }> = {
  0: { kind: "head", art: "head" },
  1: { kind: "peek", art: "peek" },
  4: { kind: "sit", art: "sit" },
  6: { kind: "notch", art: "peek" },
};

/**
 * Optical spacing, in em, added after each letter. Measured from the glyphs'
 * ink so every pair reads as the same gap (diagonal pairs like V–A sit
 * closer than straight stems), with room for the terracotta extrude.
 * Tuned for DEVARSH in Dela Gothic One; other words get no extra space.
 */
const KERN = [0.023, 0.033, -0.01, 0.03, 0.019, 0.02];

/**
 * The giant hero word with four small Devarshes on it. Each letter is a slot:
 * a mask the glyph rises out of, plus any figure attached to it (behind the
 * glyph for the peeks, in front for the sticker and the seat). Decorative and
 * aria-hidden: the h1 carries the name. With no JS or reduced motion
 * everything renders in place.
 */
export function HeroWordmark({ text, figures }: { text: string; figures: Figures }) {
  let n = 0;
  return (
    <div className="hero-word-wrap pointer-events-none absolute inset-x-0 select-none text-center">
      <div className="hero-word-box relative inline-block">
        <span aria-hidden className="hero-word block whitespace-nowrap font-display leading-none text-chalk">
          {[...text].map((ch, i) => {
            const pose = POSES[i];
            const art = pose ? figures[pose.art] : null;
            return (
              <span
                key={i}
                data-i={i}
                className="hero-slot relative inline-block"
                style={text === "DEVARSH" && KERN[i] ? { marginRight: `${KERN[i]}em` } : undefined}
              >
                <span className="hero-mask relative inline-block">
                  <span className="hero-letter inline-block" style={{ "--i": i } as CSSProperties}>
                    {ch}
                  </span>
                </span>
                {pose && art && (
                  <Image
                    src={art.src}
                    alt=""
                    width={art.width}
                    height={art.height}
                    priority
                    unoptimized
                    className={`hero-fig hero-fig-${pose.kind}`}
                    style={{ "--f": n++ } as CSSProperties}
                  />
                )}
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
}

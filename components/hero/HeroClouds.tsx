import type { CSSProperties } from "react";

/** An Archimedean spiral as an SVG path, from the centre outward. */
function spiral(cx: number, cy: number, r: number, turns: number, start = 0) {
  const steps = Math.round(turns * 28);
  let d = "";
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const a = start + t * turns * Math.PI * 2;
    const x = cx + Math.cos(a) * r * t;
    const y = cy + Math.sin(a) * r * t;
    d += `${s ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

type Puff = [number, number, number];
const SHAPES: { puffs: Puff[]; swirls: [number, number, number][]; tail?: [number, number] }[] = [
  {
    puffs: [[46, 72, 28], [80, 50, 33], [122, 46, 30], [156, 66, 27], [102, 80, 28], [62, 86, 20], [138, 86, 22]],
    swirls: [[78, 66, 14], [120, 60, 16]],
    tail: [196, 74],
  },
  {
    puffs: [[50, 68, 26], [86, 48, 32], [126, 58, 28], [96, 82, 26], [62, 86, 18], [128, 84, 18]],
    swirls: [[90, 64, 16]],
  },
];

/** One puffy cloud: outlined circles, then the same circles filled to hide the inner lines. */
function Cloud({ shape }: { shape: number }) {
  const { puffs, swirls, tail } = SHAPES[shape];
  return (
    <svg viewBox="0 0 220 120" className="block h-auto w-full overflow-visible" aria-hidden>
      {tail && (
        <path
          d={`${spiral(tail[0], tail[1], 17, 1.3, Math.PI * 0.6)}`}
          className="fill-none stroke-paper"
          strokeWidth={7}
          strokeLinecap="round"
        />
      )}
      {/* terracotta extrude, offset down-right like the letters */}
      <g className="fill-accent" transform="translate(9 9)">
        {puffs.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g className="fill-paper stroke-ink" strokeWidth={10}>
        {puffs.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g className="fill-paper">
        {puffs.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g className="hero-swirls fill-none stroke-ink" strokeWidth={4} strokeLinecap="round">
        {swirls.map(([x, y, r], i) => (
          <path key={i} d={spiral(x, y, r, 1.7, i * 1.7)} />
        ))}
      </g>
    </svg>
  );
}

/** Where the clouds float, as percentages of the hero, with size and drift timing. */
const PLACES: {
  x: string;
  y: string;
  w: string;
  shape: number;
  d: number;
  flip?: boolean;
  /** Shown at every width. */
  wide?: boolean;
  /** Phones only: fills the open space above and below the word there. */
  phone?: boolean;
}[] = [
  { x: "31%", y: "20%", w: "15cqw", shape: 0, d: 0, wide: true },
  { x: "63%", y: "21%", w: "13cqw", shape: 1, d: 1, flip: true, wide: true },
  { x: "1%", y: "60%", w: "13cqw", shape: 0, d: 2 },
  { x: "37%", y: "64%", w: "9cqw", shape: 1, d: 3 },
  { x: "84%", y: "58%", w: "11cqw", shape: 0, d: 4, flip: true },
  { x: "3%", y: "12%", w: "18cqw", shape: 1, d: 5, phone: true },
  { x: "78%", y: "14%", w: "16cqw", shape: 0, d: 6, flip: true, phone: true },
  { x: "6%", y: "48%", w: "13cqw", shape: 0, d: 7, phone: true },
  { x: "72%", y: "49%", w: "15cqw", shape: 1, d: 8, flip: true, phone: true },
];

/**
 * Puffy, swirled cartoon clouds drifting around the hero word, filling the
 * open space. Drawn in code in the portfolio's cream and ink. Decorative and
 * aria-hidden; they pop in after the letters, then bob gently. Reduced motion
 * or no JS: still, in place.
 */
export function HeroClouds() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {PLACES.map((p, i) => (
        <div
          key={i}
          className={`hero-cloud absolute ${p.phone ? "md:hidden" : p.wide ? "" : "max-md:hidden"}`}
          style={{ left: p.x, top: p.y, width: p.w, "--c": p.d } as CSSProperties}
        >
          <div className="hero-cloud-bob" style={{ scale: p.flip ? "-1 1" : undefined }}>
            <Cloud shape={p.shape} />
          </div>
        </div>
      ))}
    </div>
  );
}

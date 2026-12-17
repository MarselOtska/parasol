/**
 * The Parasol mark: a beach umbrella seen from above, eight panels
 * alternating sun and foam. Used as the logo and as every sunbed on the map.
 */
const PANELS = 8;

const wedge = (r: number, i: number): string => {
  const a0 = (i / PANELS) * Math.PI * 2 - Math.PI / 2;
  const a1 = ((i + 1) / PANELS) * Math.PI * 2 - Math.PI / 2;
  const x0 = (r * Math.cos(a0)).toFixed(2);
  const y0 = (r * Math.sin(a0)).toFixed(2);
  const x1 = (r * Math.cos(a1)).toFixed(2);
  const y1 = (r * Math.sin(a1)).toFixed(2);
  return `M0 0L${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}Z`;
};

const PATHS_20 = Array.from({ length: PANELS }, (_, i) => wedge(20, i));

interface UmbrellaShapeProps {
  /** Stripe colours. */
  a?: string;
  b?: string;
}

/** Umbrella centred on 0,0 with radius 20. Place it with a transform. */
export function UmbrellaShape({ a = 'var(--sun)', b = 'var(--foam)' }: UmbrellaShapeProps) {
  return (
    <g>
      {PATHS_20.map((d, i) => (
        <path key={d} d={d} fill={i % 2 ? b : a} />
      ))}
      <circle r="20" fill="none" stroke="oklch(0.2 0.05 240 / 0.25)" strokeWidth="1" />
      <circle r="2.6" fill="var(--ink)" />
    </g>
  );
}

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-22 -22 44 44" aria-hidden="true">
      <UmbrellaShape a="var(--sun)" b="var(--coral)" />
    </svg>
  );
}

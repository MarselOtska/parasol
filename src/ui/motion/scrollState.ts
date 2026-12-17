/**
 * Shared, mutable scroll state read every frame by the WebGL sea and the
 * header clock. Deliberately outside React: 60 updates a second must not
 * re-render components.
 */
export const scrollState = {
  /** 0 at the top of the page (late morning), 1 at the bottom (after sunset). */
  progress: 0,
  /** Signed scroll velocity in px per frame, as reported by Lenis. */
  velocity: 0,
};

const OPEN_MIN = 10 * 60;
const CLOSE_MIN = 21 * 60;

/** Map scroll progress to a beach clock, 10:00 to 21:00, in 5-minute steps. */
export const clockFor = (progress: number): string => {
  const p = Math.min(1, Math.max(0, progress));
  const mins = OPEN_MIN + Math.round(((CLOSE_MIN - OPEN_MIN) * p) / 5) * 5;
  return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
};

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/** Register GSAP plugins exactly once. Import gsap from here, never from 'gsap' directly in UI code. */
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out', duration: 0.9 });

export { gsap, ScrollTrigger, SplitText };

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Desktop gets pinned, scrubbed storytelling; small screens get the same story unpinned. */
export const DESKTOP = '(min-width: 960px) and (prefers-reduced-motion: no-preference)';
export const MOBILE = '(max-width: 959px) and (prefers-reduced-motion: no-preference)';
export const REDUCED = '(prefers-reduced-motion: reduce)';

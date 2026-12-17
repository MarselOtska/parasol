import Lenis from 'lenis';
import { useEffect, type ReactNode } from 'react';
import { gsap, prefersReducedMotion, ScrollTrigger } from './gsap';
import { scrollState } from './scrollState';

const writeDay = (progress: number, velocity: number) => {
  scrollState.progress = progress;
  scrollState.velocity = velocity;
  const root = document.documentElement.style;
  root.setProperty('--day', progress.toFixed(4));
  root.setProperty('--dusk', Math.min(1, Math.max(0, (progress - 0.4) / 0.55)).toFixed(4));
};

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger and
 * Lenis share one clock. Reduced motion keeps native scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        writeDay(max > 0 ? window.scrollY / max : 0, 0);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: 0 }, autoRaf: false });
    lenis.on('scroll', (l: Lenis) => {
      ScrollTrigger.update();
      writeDay(l.progress, l.velocity);
    });
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return children;
}

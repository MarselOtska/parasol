import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { QrTag } from '../components/QrTag';
import { useDemo } from '../demo/demoContext';
import { gsap, SplitText } from '../motion/gsap';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { spot } = useDemo();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('.hero__title', { type: 'lines,words', mask: 'lines' });
        const intro = gsap.timeline({ delay: 0.15 });
        intro
          .from(split.words, { yPercent: 115, duration: 1.5, stagger: 0.07 })
          .from(
            '.hero__lead, .hero__actions',
            { autoAlpha: 0, y: 28, filter: 'blur(10px)', stagger: 0.12 },
            0.55,
          )
          .from(
            '.hero__swing',
            { rotate: -32, yPercent: -60, autoAlpha: 0, duration: 2, ease: 'elastic.out(1, 0.45)' },
            0.7,
          )
          .from('.hero__pole', { scaleY: 0, transformOrigin: '50% 0%', duration: 1.1 }, 0.55);

        gsap.to('.hero__inner', {
          yPercent: -14,
          autoAlpha: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root} aria-labelledby="hero-title">
      <div className="hero__inner wrap">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title">
            Every sunbed is a table.
          </h1>
          <p className="hero__lead lead">
            Your guests lie forty metres from the bar with no way to catch a waiter&rsquo;s eye.
            Parasol puts a QR code on every sunbed and umbrella. One scan, and they call, order or
            pay from where they lie. The waiter of that zone hears it at once.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#demo">
              Try the live demo <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#zones">
              See a morning on the beach
            </a>
          </div>
        </div>
        <div className="hero__tag">
          <span className="hero__pole" aria-hidden="true" />
          <div className="hero__swing">
            <QrTag spot={spot.number} href="#demo" />
          </div>
          <p className="hero__hint">
            Point your phone camera here. You are now sunbed {spot.number}.
          </p>
        </div>
      </div>
      <p className="hero__scroll">
        <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" /> Scroll, and the day goes by
      </p>
    </section>
  );
}

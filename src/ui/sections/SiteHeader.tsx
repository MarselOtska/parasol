import { Sun } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Logo } from '../components/Umbrella';
import { gsap } from '../motion/gsap';
import { clockFor, scrollState } from '../motion/scrollState';

const LINKS = [
  ['#zones', 'How it works'],
  ['#languages', 'Languages'],
  ['#payments', 'Payments'],
  ['#pricing', 'Pricing'],
] as const;

/** Fixed header. The clock shows the beach time the scroll has reached. */
export function SiteHeader() {
  const clock = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = '';
    const tick = () => {
      const t = clockFor(scrollState.progress);
      if (t !== last && clock.current) {
        clock.current.textContent = t;
        last = t;
      }
      bar.current?.toggleAttribute('data-scrolled', window.scrollY > 24);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <header className="site-header" ref={bar}>
      <a className="brand" href="#top" aria-label="Parasol, back to top">
        <Logo />
        <span>Parasol</span>
      </a>
      <nav aria-label="Primary">
        <ul>
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="clock" aria-hidden="true">
        <Sun size={15} strokeWidth={1.75} />
        <span className="data" ref={clock}>
          10:00
        </span>
      </p>
      <a className="btn btn--sm" href="#demo">
        Try the demo
      </a>
    </header>
  );
}

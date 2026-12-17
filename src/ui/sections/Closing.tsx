import { ArrowRight, CodeXml } from 'lucide-react';
import { Shore } from '../components/Shore';
import { Logo } from '../components/Umbrella';

export const REPO_URL = 'https://github.com/MarselOtska/parasol';

const FAQ = [
  {
    q: 'Does it work on mobile data at the beach?',
    a: "Yes. The guest page is small and opens on the guest's own 4G or 5G. Waiters need a connection too, from the venue's Wi-Fi or their own data.",
  },
  {
    q: 'Do guests need to install an app?',
    a: 'No. The QR code opens a web page. Nothing to download, no account to create.',
  },
  {
    q: 'Can I run sunbeds and bar tables in one account?',
    a: 'Yes. Make a zone for the sunbeds, one for the pool and one for the bar, each with its own waiters.',
  },
  {
    q: 'What stops someone walking past from spamming orders?',
    a: "Cooldowns, an hourly limit, an optional PIN under the umbrella, a radius around the venue, and a freeze switch on every waiter's phone.",
  },
  {
    q: 'What happens to my setup in winter?',
    a: 'Stop paying and the venue drops to the free edition. Your menu, spots and history stay for next season.',
  },
] as const;

export function Faq() {
  return (
    <section className="section section--sand faq" id="faq" aria-labelledby="faq-title">
      <Shore />
      <div className="wrap faq__grid">
        <h2 id="faq-title">What owners ask first.</h2>
        <div className="faq__list">
          {FAQ.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <Shore flip />
    </section>
  );
}

export function Closing() {
  return (
    <>
      <section className="section closing" aria-labelledby="close-title">
        <div className="wrap closing__inner">
          <h2 id="close-title">The sun goes down. Every bill is paid.</h2>
          <p className="lead">
            Set up your zones, print the codes, and open the season with a beach that takes its own
            orders.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#demo">
              Try the live demo <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href={REPO_URL}>
              <CodeXml size={18} strokeWidth={1.75} aria-hidden="true" /> Read the source
            </a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap site-footer__inner">
          <p className="brand">
            <Logo size={22} /> <span>Parasol</span>
          </p>
          <p>A design and engineering showcase. The venue, waiters and prices are fictional.</p>
          <p className="data">© 2026 · MIT licensed</p>
        </div>
      </footer>
    </>
  );
}

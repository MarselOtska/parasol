import { useGSAP } from '@gsap/react';
import { BellRing, QrCode, Users } from 'lucide-react';
import { useRef } from 'react';
import { Shore } from '../components/Shore';
import { UmbrellaShape } from '../components/Umbrella';
import { DESKTOP, gsap, MOBILE, REDUCED } from '../motion/gsap';

type ZoneKey = 'front' | 'pool' | 'bar';

const WAITERS: Readonly<Record<ZoneKey, { name: string; zone: string; x: number; y: number }>> = {
  front: { name: 'Nikos', zone: 'Front row', x: 612, y: 142 },
  pool: { name: 'Eleni', zone: 'Pool deck', x: 376, y: 336 },
  bar: { name: 'Marco', zone: 'Bar terrace', x: 516, y: 404 },
};

/** A morning on the demo beach: who calls, from where, for what. */
const EVENTS: readonly { spot: number; zone: ZoneKey; what: string; at: string }[] = [
  { spot: 14, zone: 'front', what: 'Call waiter', at: '10:42' },
  { spot: 22, zone: 'pool', what: '2× Freddo espresso', at: '10:43' },
  { spot: 31, zone: 'bar', what: 'Bill', at: '10:45' },
  { spot: 3, zone: 'front', what: 'Greek salad, frozen lemonade', at: '10:46' },
  { spot: 26, zone: 'pool', what: 'Call waiter', at: '10:48' },
  { spot: 9, zone: 'front', what: 'Bill', at: '10:49' },
];

const spotPos = (n: number): [number, number] => {
  if (n <= 8) return [60 + (n - 1) * 72, 110];
  if (n <= 16) return [60 + (n - 9) * 72, 175];
  if (n <= 22) return [60 + (n - 17) * 56, 268];
  if (n <= 28) return [60 + (n - 23) * 56, 405];
  const i = n - 29;
  return [[450, 520, 590][i % 3] ?? 450, i < 3 ? 290 : 360];
};

const SUNBEDS = Array.from({ length: 28 }, (_, i) => i + 1);
const TABLES = [29, 30, 31, 32, 33, 34];

export function BeachMap() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const build = () => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
        EVENTS.forEach((ev, i) => {
          const [sx, sy] = spotPos(ev.spot);
          const w = WAITERS[ev.zone];
          const t = i * 1.1;
          tl.fromTo(
            `.halo-${i}`,
            { scale: 0.7, autoAlpha: 1 },
            { scale: 2.4, autoAlpha: 0, duration: 0.8, transformOrigin: '50% 50%' },
            t,
          )
            .fromTo(
              `.ping-${i}`,
              { attr: { cx: sx, cy: sy }, autoAlpha: 1 },
              { attr: { cx: w.x, cy: w.y }, duration: 0.55, ease: 'power2.inOut' },
              t + 0.2,
            )
            .to(`.ping-${i}`, { autoAlpha: 0, duration: 0.1 }, t + 0.75)
            .fromTo(
              `.waiter-${ev.zone}`,
              { scale: 1 },
              { scale: 1.35, duration: 0.15, yoyo: true, repeat: 1, transformOrigin: '50% 50%' },
              t + 0.72,
            )
            .fromTo(
              `.call-${i}`,
              { autoAlpha: 0, y: 18, filter: 'blur(6px)' },
              { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.5 },
              t + 0.75,
            );
        });
        return tl;
      };

      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => {
        const tl = build();
        gsap.to(tl, {
          progress: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.beach__stage',
            start: 'center center',
            end: '+=2200',
            pin: true,
            scrub: 0.6,
          },
        });
      });
      mm.add(MOBILE, () => {
        const tl = build();
        gsap.to(tl, {
          progress: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.beach__stage',
            start: 'top 70%',
            end: 'bottom 40%',
            scrub: 0.6,
          },
        });
      });
      mm.add(REDUCED, () => {
        gsap.set('.beach .call', { autoAlpha: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section
      className="section section--sand beach"
      id="zones"
      ref={root}
      aria-labelledby="zones-title"
    >
      <Shore />
      <div className="wrap">
        <div className="section__head beach__head">
          <h2 id="zones-title">One scan. The right waiter. In order.</h2>
          <p className="lead">
            10:40. Sunbed 14 wants a waiter. Sunbed 22 wants two freddos. Table 31 wants the bill.
            Each call goes only to the waiter who covers that zone, straight to their phone, with a
            sound, in the order it arrived. Nobody shouts across the sand. Nobody gets forgotten.
          </p>
          <ul className="points">
            <li>
              <QrCode size={22} strokeWidth={1.5} aria-hidden="true" /> A numbered QR code for every
              spot, printed in your colours, at your size.
            </li>
            <li>
              <Users size={22} strokeWidth={1.5} aria-hidden="true" /> Zones for the front row, the
              pool and the bar, each with its own waiters.
            </li>
            <li>
              <BellRing size={22} strokeWidth={1.5} aria-hidden="true" /> A first-come, first-served
              queue on every waiter&rsquo;s phone, with sound.
            </li>
          </ul>
        </div>

        <div className="beach__stage">
          <figure className="beach__map">
            <svg viewBox="0 0 640 520" role="img" aria-labelledby="map-title map-desc">
              <title id="map-title">Demo beach seen from above</title>
              <desc id="map-desc">
                Sixteen front-row sunbeds by the water, twelve around the pool and six bar tables.
                Calls travel from each spot to the waiter of its zone.
              </desc>
              <path
                className="map__sea"
                d="M0 0H640V48C560 62 470 40 380 52C290 64 200 40 110 54C70 60 30 56 0 50Z"
              />
              <path
                className="map__foam"
                d="M0 50C30 56 70 60 110 54C200 40 290 64 380 52C470 40 560 62 640 48"
              />
              <rect className="map__pool" x="36" y="300" width="304" height="66" rx="16" />
              <rect className="map__deck" x="412" y="250" width="216" height="240" rx="20" />
              <rect className="map__counter" x="428" y="430" width="184" height="26" rx="8" />

              {SUNBEDS.map((n) => {
                const [x, y] = spotPos(n);
                return (
                  <g key={n} transform={`translate(${x} ${y}) scale(0.9)`}>
                    <UmbrellaShape a={n <= 16 ? 'var(--sun)' : 'var(--sea)'} />
                    <text className="map__num" y="36" textAnchor="middle">
                      {n}
                    </text>
                  </g>
                );
              })}
              {TABLES.map((n) => {
                const [x, y] = spotPos(n);
                return (
                  <g key={n} transform={`translate(${x} ${y})`}>
                    <circle r="16" className="map__table" />
                    <text className="map__num map__num--in" y="4" textAnchor="middle">
                      {n}
                    </text>
                  </g>
                );
              })}

              <text className="map__zone" x="36" y="224">
                FRONT ROW · NIKOS
              </text>
              <text className="map__zone" x="36" y="452">
                POOL DECK · ELENI
              </text>
              <text className="map__zone" x="428" y="482">
                BAR TERRACE · MARCO
              </text>

              {(Object.keys(WAITERS) as ZoneKey[]).map((k) => (
                <g key={k} className={`waiter waiter-${k}`}>
                  <circle cx={WAITERS[k].x} cy={WAITERS[k].y} r="11" />
                  <text x={WAITERS[k].x} y={WAITERS[k].y + 4} textAnchor="middle">
                    {WAITERS[k].name[0]}
                  </text>
                </g>
              ))}

              {EVENTS.map((ev, i) => {
                const [x, y] = spotPos(ev.spot);
                return (
                  <g key={i} aria-hidden="true">
                    <circle className={`halo halo-${i}`} cx={x} cy={y} r="20" />
                    <circle className={`ping ping-${i}`} cx={x} cy={y} r="6" />
                  </g>
                );
              })}
            </svg>
            <figcaption className="data">Simulation · demo beach</figcaption>
          </figure>

          <div className="beach__queues">
            {(Object.keys(WAITERS) as ZoneKey[]).map((k) => (
              <div className="zone-queue" key={k}>
                <p className="zone-queue__who">
                  <strong>{WAITERS[k].name}</strong> <span>{WAITERS[k].zone}</span>
                </p>
                <ol>
                  {EVENTS.map((ev, i) =>
                    ev.zone === k ? (
                      <li key={i} className={`call call-${i}`}>
                        <span className="data call__no">No. {ev.spot}</span>
                        <span className="call__what">{ev.what}</span>
                        <span className="data call__at">{ev.at}</span>
                      </li>
                    ) : null,
                  )}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

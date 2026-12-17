import { BellRing, Hourglass, KeyRound, MapPin, ShieldCheck, Snowflake, Timer } from 'lucide-react';
import { useMemo, useState } from 'react';
import { createParasolService } from '@/application/service';
import type { SpotId } from '@/domain';
import { createDemoVenue } from '@/infrastructure/demoVenue';
import { createMemoryStore, randomIds, systemClock } from '@/infrastructure/memoryStore';
import { describeError } from '../demo/messages';

const RULES = [
  {
    Icon: Timer,
    title: 'Cooldown',
    text: 'A waiting time between two requests from the same spot.',
  },
  { Icon: Hourglass, title: 'Hourly limit', text: 'A ceiling on requests per spot, per hour.' },
  {
    Icon: KeyRound,
    title: 'Umbrella PIN',
    text: 'An optional code printed under the umbrella, for venues that want one.',
  },
  {
    Icon: MapPin,
    title: 'Geofence',
    text: 'Requests count only inside a radius around your venue.',
  },
  { Icon: Snowflake, title: 'Freeze', text: 'Any waiter can freeze a spot with one tap.' },
] as const;

const SPOT = 'spot-7' as SpotId;

export function OpenSpace() {
  // Its own sandbox, so this toy never spills into the main demo queue.
  const service = useMemo(
    () =>
      createParasolService({
        venue: createDemoVenue(),
        store: createMemoryStore(),
        clock: systemClock,
        ids: randomIds,
      }),
    [],
  );
  const [frozen, setFrozen] = useState(false);
  const [log, setLog] = useState<{ ok: boolean; text: string }[]>([]);

  const call = () => {
    const r = service.submit({ spotId: SPOT, kind: 'call-waiter' });
    const entry = r.ok
      ? { ok: true, text: 'Accepted. Nikos gets the call.' }
      : { ok: false, text: describeError(r.error) };
    setLog((l) => [entry, ...l].slice(0, 4));
  };

  const toggleFreeze = () => {
    service.setFrozen(SPOT, !frozen);
    setFrozen(!frozen);
  };

  return (
    <section className="section guard" id="safety" aria-labelledby="guard-title">
      <div className="wrap guard__grid">
        <div className="section__head">
          <h2 id="guard-title">A public QR code, with a lifeguard on duty.</h2>
          <p className="lead">
            On a beach, anyone walking past can scan. Parasol assumes they will.
          </p>
        </div>

        <ul className="rules">
          {RULES.map(({ Icon, title, text }) => (
            <li key={title}>
              <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>

        <div className="tryit">
          <p className="tryit__title">
            <ShieldCheck size={20} strokeWidth={1.5} aria-hidden="true" /> Try to pester the waiter
            from sunbed No. 7.
          </p>
          <div className="tryit__actions">
            <button type="button" className="btn btn--sm" onClick={call}>
              <BellRing size={16} aria-hidden="true" /> Call waiter
            </button>
            <button
              type="button"
              className="btn btn--sm btn--ghost"
              aria-pressed={frozen}
              onClick={toggleFreeze}
            >
              <Snowflake size={16} aria-hidden="true" />{' '}
              {frozen ? 'Unfreeze No. 7' : 'Freeze No. 7'}
            </button>
          </div>
          <ol className="tryit__log" aria-live="polite">
            {log.length === 0 && <li className="tryit__hint">Press Call waiter twice in a row.</li>}
            {log.map((e, i) => (
              <li key={`${i}-${e.text}`} className={e.ok ? 'is-ok' : 'is-no'}>
                {e.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

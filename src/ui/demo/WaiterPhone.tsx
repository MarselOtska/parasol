import {
  BellRing,
  Check,
  Footprints,
  ReceiptText,
  Snowflake,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  findItem,
  formatMoney,
  localize,
  type RequestKind,
  type ServiceRequest,
  type Venue,
} from '@/domain';
import { playChime } from './chime';
import { KIND_LABEL } from './messages';
import { useDemo, useFrozen, useZoneQueue } from './demoContext';

const KIND_ICON: Readonly<Record<RequestKind, typeof BellRing>> = {
  'call-waiter': BellRing,
  bill: ReceiptText,
  order: UtensilsCrossed,
};

const timeOf = (ms: number) =>
  new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

/** The zone waiter's phone: a first-come, first-served queue with sound. */
export function WaiterPhone() {
  const { venue, service, spot } = useDemo();
  const zone = venue.zones.find((z) => z.id === spot.zoneId);
  const queue = useZoneQueue(spot.zoneId);
  const frozen = useFrozen(spot.id);
  const [sound, setSound] = useState(true);
  const seen = useRef(new Set<string>());

  useEffect(() => {
    const fresh = queue.filter((r) => r.status === 'queued' && !seen.current.has(r.id));
    fresh.forEach((r) => seen.current.add(r.id));
    if (fresh.length && sound) playChime();
  }, [queue, sound]);

  return (
    <section
      className="phone phone--waiter"
      aria-label={`Waiter phone for ${zone?.name ?? 'zone'}`}
    >
      <header className="phone__bar">
        <div>
          <p className="phone__venue">{zone?.waiter} · Waiter</p>
          <p className="phone__where data">
            {zone?.name} · {queue.length} open
          </p>
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-pressed={sound}
          aria-label={sound ? 'Mute new-request sound' : 'Turn on new-request sound'}
          onClick={() => setSound((s) => !s)}
        >
          {sound ? (
            <Volume2 size={18} aria-hidden="true" />
          ) : (
            <VolumeX size={18} aria-hidden="true" />
          )}
        </button>
      </header>

      <ol className="queue" aria-live="polite" aria-label="Open requests, oldest first">
        {queue.length === 0 && (
          <li className="queue__empty">
            Quiet on the front row. Send something from sunbed {spot.number} and it lands here.
          </li>
        )}
        {queue.map((r) => (
          <QueueCard
            key={r.id}
            request={r}
            venue={venue}
            onAdvance={() => service.advanceRequest(r.id)}
          />
        ))}
      </ol>

      <label className="freeze">
        <input
          type="checkbox"
          checked={frozen}
          onChange={(e) => service.setFrozen(spot.id, e.target.checked)}
        />
        <Snowflake size={16} aria-hidden="true" />
        <span>Freeze sunbed {spot.number}</span>
      </label>
    </section>
  );
}

interface QueueCardProps {
  readonly request: ServiceRequest;
  readonly venue: Venue;
  readonly onAdvance: () => void;
}

function QueueCard({ request: r, venue, onAdvance }: QueueCardProps) {
  const Icon = KIND_ICON[r.kind];
  return (
    <li className={`ticket ticket--${r.status}`}>
      <div className="ticket__head">
        <span className="ticket__spot data">No. {r.spotNumber}</span>
        <span className="ticket__kind">
          <Icon size={15} aria-hidden="true" /> {KIND_LABEL[r.kind]}
        </span>
        <time className="ticket__time data" dateTime={new Date(r.createdAt).toISOString()}>
          {timeOf(r.createdAt)}
        </time>
      </div>
      {r.order && (
        <ul className="ticket__lines">
          {r.order.lines.map((l) => {
            const item = findItem(venue, l.itemId);
            return (
              <li key={l.itemId}>
                <span className="data">{l.qty}×</span> {item ? localize(item.name, 'en') : l.itemId}
              </li>
            );
          })}
          <li className="ticket__total data">
            {formatMoney(r.order.total)} ·{' '}
            {r.order.receipt === 'service-receipt' ? 'Service receipt' : 'Retail receipt'}
          </li>
        </ul>
      )}
      <button type="button" className="btn btn--sm btn--ink ticket__action" onClick={onAdvance}>
        {r.status === 'queued' ? (
          <>
            <Footprints size={15} aria-hidden="true" /> On my way
          </>
        ) : (
          <>
            <Check size={15} aria-hidden="true" /> Served
          </>
        )}
      </button>
    </li>
  );
}

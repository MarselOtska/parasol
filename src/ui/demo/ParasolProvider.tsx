import { useMemo, type ReactNode } from 'react';
import { createParasolService } from '@/application/service';
import { findSpot, type Spot, type Venue } from '@/domain';
import { createDemoVenue, DEMO_SPOT_ID } from '@/infrastructure/demoVenue';
import { createMemoryStore, randomIds, systemClock } from '@/infrastructure/memoryStore';
import { Ctx, type DemoContext } from './demoContext';

const spotFromUrl = (venue: Venue): Spot => {
  const n = Number(new URLSearchParams(window.location.search).get('spot'));
  const fromUrl = Number.isInteger(n) ? venue.spots.find((s) => s.number === n) : undefined;
  return fromUrl ?? findSpot(venue, DEMO_SPOT_ID) ?? (venue.spots[0] as Spot);
};

/** Composition root for the demo: wires domain, application and infrastructure together. */
export function ParasolProvider({
  children,
  venue: given,
}: {
  children: ReactNode;
  venue?: Venue;
}) {
  const value = useMemo<DemoContext>(() => {
    const venue = given ?? createDemoVenue();
    const service = createParasolService({
      venue,
      store: createMemoryStore(),
      clock: systemClock,
      ids: randomIds,
    });
    const spot = spotFromUrl(venue);
    // A resting request from a neighbour, so the waiter phone opens mid-shift, not empty.
    const neighbour = venue.spots.find((s) => s.zoneId === spot.zoneId && s.id !== spot.id);
    if (neighbour) service.submit({ spotId: neighbour.id, kind: 'bill' });
    return { venue, service, spot };
  }, [given]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

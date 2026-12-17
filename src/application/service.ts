import {
  advance,
  cartTotal,
  checkGuards,
  classifyReceipt,
  err,
  findSpot,
  ok,
  zoneQueue,
  type Cart,
  type GuardViolation,
  type LatLng,
  type RequestId,
  type RequestKind,
  type Result,
  type ServiceRequest,
  type SpotId,
  type Venue,
  type ZoneId,
} from '@/domain';
import type { Clock, IdGenerator, RequestStore } from './ports';

export type SubmitError =
  GuardViolation | { readonly kind: 'unknown-spot' } | { readonly kind: 'empty-order' };

export interface SubmitInput {
  readonly spotId: SpotId;
  readonly kind: RequestKind;
  readonly cart?: Cart;
  readonly location?: LatLng;
  readonly pin?: string;
}

export interface Deps {
  readonly venue: Venue;
  readonly store: RequestStore;
  readonly clock: Clock;
  readonly ids: IdGenerator;
}

/**
 * The application service: every use case the guest page and the waiter
 * phone need. UI code calls these; it never touches the domain rules directly.
 */
export const createParasolService = ({ venue, store, clock, ids }: Deps) => {
  const submit = (input: SubmitInput): Result<ServiceRequest, SubmitError> => {
    const spot = findSpot(venue, input.spotId);
    if (!spot) return err({ kind: 'unknown-spot' });

    const lines = input.cart?.lines ?? [];
    if (input.kind === 'order' && lines.length === 0) return err({ kind: 'empty-order' });

    const now = clock.now();
    const history = store
      .all()
      .filter((r) => r.spotId === spot.id)
      .map((r) => r.createdAt);

    const guard = checkGuards({
      spot,
      policy: venue.policy,
      now,
      history,
      frozen: store.isFrozen(spot.id),
      ...(input.location ? { location: input.location } : {}),
      ...(input.pin !== undefined ? { pin: input.pin } : {}),
    });
    if (!guard.ok) return guard;

    const request: ServiceRequest = {
      id: ids.next(),
      spotId: spot.id,
      spotNumber: spot.number,
      zoneId: spot.zoneId,
      kind: input.kind,
      createdAt: now,
      status: 'queued',
      ...(input.kind === 'order'
        ? {
            order: {
              lines,
              total: cartTotal({ lines }, venue.menu),
              receipt: classifyReceipt(lines, venue.menu),
            },
          }
        : {}),
    };
    store.save(request);
    return ok(request);
  };

  const advanceRequest = (id: RequestId): ServiceRequest | undefined => {
    const current = store.all().find((r) => r.id === id);
    if (!current) return undefined;
    const next = advance(current);
    store.save(next);
    return next;
  };

  return {
    submit,
    advanceRequest,
    queue: (zoneId: ZoneId) => zoneQueue(store.all(), zoneId),
    setFrozen: (spotId: SpotId, frozen: boolean) => store.setFrozen(spotId, frozen),
    isFrozen: (spotId: SpotId) => store.isFrozen(spotId),
    subscribe: (listener: () => void) => store.subscribe(listener),
  };
};

export type ParasolService = ReturnType<typeof createParasolService>;

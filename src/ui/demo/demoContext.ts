import { createContext, useCallback, useContext, useRef, useSyncExternalStore } from 'react';
import type { ParasolService } from '@/application/service';
import type { ServiceRequest, Spot, SpotId, Venue, ZoneId } from '@/domain';

export interface DemoContext {
  readonly venue: Venue;
  readonly service: ParasolService;
  /** The sunbed this browser plays: ?spot=N from a scanned QR code, else No. 14. */
  readonly spot: Spot;
}

export const Ctx = createContext<DemoContext | null>(null);

export const useDemo = (): DemoContext => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useDemo must be used inside <ParasolProvider>');
  return ctx;
};

const EMPTY: readonly ServiceRequest[] = [];

/** Live queue for a zone. Re-renders only when the store changes. */
export const useZoneQueue = (zoneId: ZoneId): readonly ServiceRequest[] => {
  const { service } = useDemo();
  const cache = useRef<{ key: string; value: readonly ServiceRequest[] }>({
    key: '',
    value: EMPTY,
  });
  const snapshot = useCallback(() => {
    const next = service.queue(zoneId);
    const key = next.map((r) => `${r.id}:${r.status}`).join('|');
    if (key !== cache.current.key) cache.current = { key, value: next };
    return cache.current.value;
  }, [service, zoneId]);
  return useSyncExternalStore(service.subscribe, snapshot);
};

export const useFrozen = (spotId: SpotId): boolean => {
  const { service } = useDemo();
  return useSyncExternalStore(service.subscribe, () => service.isFrozen(spotId));
};

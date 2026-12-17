import { describe, expect, it, vi } from 'vitest';
import {
  addItem,
  emptyCart,
  type MenuItemId,
  type RequestId,
  type SpotId,
  type ZoneId,
} from '@/domain';
import { createDemoVenue, DEMO_SPOT_ID } from '@/infrastructure/demoVenue';
import { createMemoryStore } from '@/infrastructure/memoryStore';
import { createParasolService } from './service';

const setup = () => {
  let now = 1_000_000;
  let n = 0;
  const store = createMemoryStore();
  const service = createParasolService({
    venue: createDemoVenue(),
    store,
    clock: { now: () => now },
    ids: { next: () => `req-${++n}` as RequestId },
  });
  return { service, store, tick: (ms: number) => (now += ms) };
};

describe('ParasolService', () => {
  it('routes a waiter call to the spot zone queue', () => {
    const { service } = setup();
    const r = service.submit({ spotId: DEMO_SPOT_ID, kind: 'call-waiter' });
    expect(r.ok).toBe(true);
    expect(service.queue('front' as ZoneId)).toHaveLength(1);
    expect(service.queue('pool' as ZoneId)).toHaveLength(0);
  });

  it('prices orders and picks the receipt type', () => {
    const { service } = setup();
    const cart = addItem(addItem(emptyCart(), 'sunbed' as MenuItemId), 'freddo' as MenuItemId);
    const r = service.submit({ spotId: DEMO_SPOT_ID, kind: 'order', cart });
    expect(r.ok && r.value.order).toMatchObject({
      total: { cents: 1950 },
      receipt: 'retail-receipt',
    });
  });

  it('rejects empty orders and unknown spots', () => {
    const { service } = setup();
    expect(service.submit({ spotId: DEMO_SPOT_ID, kind: 'order' })).toMatchObject({
      error: { kind: 'empty-order' },
    });
    expect(service.submit({ spotId: 'nope' as SpotId, kind: 'bill' })).toMatchObject({
      error: { kind: 'unknown-spot' },
    });
  });

  it('applies the cooldown per spot, not per venue', () => {
    const { service, tick } = setup();
    service.submit({ spotId: DEMO_SPOT_ID, kind: 'call-waiter' });
    expect(service.submit({ spotId: DEMO_SPOT_ID, kind: 'bill' })).toMatchObject({
      error: { kind: 'cooldown' },
    });
    expect(service.submit({ spotId: 'spot-3' as SpotId, kind: 'bill' }).ok).toBe(true);
    tick(8_000);
    expect(service.submit({ spotId: DEMO_SPOT_ID, kind: 'bill' }).ok).toBe(true);
  });

  it('lets a waiter freeze a spot and walk a request to done', () => {
    const { service } = setup();
    service.setFrozen(DEMO_SPOT_ID, true);
    expect(service.isFrozen(DEMO_SPOT_ID)).toBe(true);
    expect(service.submit({ spotId: DEMO_SPOT_ID, kind: 'call-waiter' })).toMatchObject({
      error: { kind: 'frozen' },
    });
    service.setFrozen(DEMO_SPOT_ID, false);
    const r = service.submit({ spotId: DEMO_SPOT_ID, kind: 'call-waiter' });
    if (!r.ok) throw new Error('expected ok');
    service.advanceRequest(r.value.id);
    expect(service.advanceRequest(r.value.id)?.status).toBe('done');
    expect(service.queue('front' as ZoneId)).toHaveLength(0);
    expect(service.advanceRequest('missing' as RequestId)).toBeUndefined();
  });

  it('notifies subscribers on change and stops after unsubscribe', () => {
    const { service } = setup();
    const listener = vi.fn();
    const off = service.subscribe(listener);
    service.submit({ spotId: DEMO_SPOT_ID, kind: 'call-waiter' });
    off();
    service.setFrozen(DEMO_SPOT_ID, true);
    expect(listener).toHaveBeenCalledTimes(1);
  });
});

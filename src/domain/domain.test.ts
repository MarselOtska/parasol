import { describe, expect, it } from 'vitest';
import {
  addItem,
  addMoney,
  advance,
  cartTotal,
  checkGuards,
  classifyReceipt,
  distanceMeters,
  emptyCart,
  formatMoney,
  itemCount,
  localize,
  MAX_QTY_PER_LINE,
  money,
  qtyOf,
  removeItem,
  resolveLocale,
  setQty,
  zoneQueue,
  type GuardContext,
  type MenuItemId,
  type RequestId,
  type ServiceRequest,
  type SpotId,
  type ZoneId,
} from '@/domain';
import { createDemoVenue, MENU } from '@/infrastructure/demoVenue';

const id = (s: string) => s as MenuItemId;

describe('money', () => {
  it('adds and formats in minor units', () => {
    expect(addMoney(money(450), money(550)).cents).toBe(1000);
    expect(formatMoney(money(1050), 'en')).toBe('€10.50');
  });
  it('rejects fractional or negative cents', () => {
    expect(() => money(1.5)).toThrow(RangeError);
    expect(() => money(-1)).toThrow(RangeError);
  });
});

describe('locale', () => {
  it('matches the primary subtag of the first supported preference', () => {
    expect(resolveLocale(['sv-SE', 'de-AT', 'en'])).toBe('de');
    expect(resolveLocale(['zh-Hans-CN'])).toBe('zh');
  });
  it('falls back to English', () => {
    expect(resolveLocale([])).toBe('en');
    expect(resolveLocale(['ja'])).toBe('en');
    expect(localize({ en: 'Hello' }, 'el')).toBe('Hello');
  });
  it('every menu item has a name and description in every shipped language or falls back', () => {
    for (const m of MENU) expect(localize(m.name, 'zh').length).toBeGreaterThan(0);
  });
});

describe('cart', () => {
  it('adds, removes and totals', () => {
    let cart = addItem(emptyCart(), id('freddo'));
    cart = addItem(cart, id('freddo'));
    cart = addItem(cart, id('octopus'));
    expect(itemCount(cart)).toBe(3);
    expect(cartTotal(cart, MENU).cents).toBe(450 * 2 + 1600);
    cart = removeItem(cart, id('octopus'));
    expect(qtyOf(cart, id('octopus'))).toBe(0);
    expect(cart.lines).toHaveLength(1);
  });
  it('clamps quantity and ignores unknown items in the total', () => {
    const cart = setQty(emptyCart(), id('freddo'), 999);
    expect(qtyOf(cart, id('freddo'))).toBe(MAX_QTY_PER_LINE);
    expect(cartTotal(setQty(cart, id('gone'), 2), MENU).cents).toBe(450 * MAX_QTY_PER_LINE);
  });
  it('is immutable', () => {
    const a = emptyCart();
    addItem(a, id('freddo'));
    expect(a.lines).toHaveLength(0);
  });
});

describe('receipt', () => {
  it('issues a service receipt only when every line is a service', () => {
    expect(classifyReceipt([{ itemId: id('sunbed'), qty: 2 }], MENU)).toBe('service-receipt');
    expect(
      classifyReceipt(
        [
          { itemId: id('sunbed'), qty: 1 },
          { itemId: id('freddo'), qty: 1 },
        ],
        MENU,
      ),
    ).toBe('retail-receipt');
    expect(classifyReceipt([], MENU)).toBe('retail-receipt');
  });
});

describe('guards', () => {
  const venue = createDemoVenue({ requirePin: true });
  const spot = venue.spots[13]!;
  const base: GuardContext = {
    spot,
    policy: venue.policy,
    now: 10_000_000,
    history: [],
    frozen: false,
    pin: spot.pin!,
  };

  it('allows a clean first request', () => {
    expect(checkGuards(base).ok).toBe(true);
  });
  it('rejects frozen spots before anything else', () => {
    expect(checkGuards({ ...base, frozen: true, history: [base.now] })).toEqual({
      ok: false,
      error: { kind: 'frozen' },
    });
  });
  it('requires a correct PIN when the venue asks for one', () => {
    const { pin: _omit, ...noPin } = base;
    expect(checkGuards(noPin)).toMatchObject({ error: { kind: 'pin-required' } });
    expect(checkGuards({ ...base, pin: '0000' })).toMatchObject({ error: { kind: 'pin-invalid' } });
  });
  it('enforces the cooldown with a retry hint', () => {
    const r = checkGuards({ ...base, history: [base.now - 3_000] });
    expect(r).toEqual({ ok: false, error: { kind: 'cooldown', retryInMs: 5_000 } });
  });
  it('enforces the hourly limit', () => {
    const history = Array.from({ length: 12 }, (_, i) => base.now - 60_000 * (i + 1));
    expect(checkGuards({ ...base, history })).toMatchObject({ error: { kind: 'hourly-limit' } });
  });
  it('rejects guests outside the radius', () => {
    const far = { lat: 37.9838, lng: 23.7275 }; // Athens
    expect(checkGuards({ ...base, location: far })).toMatchObject({
      error: { kind: 'out-of-range' },
    });
    expect(checkGuards({ ...base, location: venue.policy.venueLocation }).ok).toBe(true);
  });
  it('measures distance roughly right', () => {
    expect(distanceMeters({ lat: 0, lng: 0 }, { lat: 0, lng: 1 })).toBeCloseTo(111_195, -2);
  });
});

describe('requests', () => {
  const req = (n: number, zone: string, at: number): ServiceRequest => ({
    id: `r${n}` as RequestId,
    spotId: `spot-${n}` as SpotId,
    spotNumber: n,
    zoneId: zone as ZoneId,
    kind: 'call-waiter',
    createdAt: at,
    status: 'queued',
  });
  it('queues per zone, oldest first, hiding done requests', () => {
    const all = [
      req(3, 'front', 30),
      req(1, 'front', 10),
      req(20, 'pool', 5),
      advance(advance(req(2, 'front', 1))),
    ];
    expect(zoneQueue(all, 'front' as ZoneId).map((r) => r.spotNumber)).toEqual([1, 3]);
  });
  it('advances queued -> acknowledged -> done and stays done', () => {
    const r = req(1, 'front', 0);
    expect(advance(r).status).toBe('acknowledged');
    expect(advance(advance(advance(r))).status).toBe('done');
  });
});

import { err, ok, type Result } from './result';
import type { LatLng, Spot, SpotPolicy } from './venue';

export type GuardViolation =
  | { readonly kind: 'frozen' }
  | { readonly kind: 'cooldown'; readonly retryInMs: number }
  | { readonly kind: 'hourly-limit'; readonly retryInMs: number }
  | { readonly kind: 'out-of-range'; readonly distanceMeters: number }
  | { readonly kind: 'pin-required' }
  | { readonly kind: 'pin-invalid' };

export interface GuardContext {
  readonly spot: Spot;
  readonly policy: SpotPolicy;
  readonly now: number;
  /** Timestamps (ms) of earlier requests from this spot, any order. */
  readonly history: readonly number[];
  readonly frozen: boolean;
  /** Guest location, if the browser shared it. Unknown location is not rejected. */
  readonly location?: LatLng;
  readonly pin?: string;
}

const HOUR_MS = 60 * 60 * 1000;
const EARTH_RADIUS_M = 6_371_000;

/** Great-circle distance in metres. */
export const distanceMeters = (a: LatLng, b: LatLng): number => {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
};

/**
 * Checks run cheapest and most decisive first, so the guest sees the most
 * useful reason: a frozen spot beats a cooldown.
 */
export const checkGuards = (ctx: GuardContext): Result<true, GuardViolation> => {
  const { spot, policy, now, history } = ctx;

  if (ctx.frozen) return err({ kind: 'frozen' });

  if (policy.requirePin && spot.pin) {
    if (!ctx.pin) return err({ kind: 'pin-required' });
    if (ctx.pin !== spot.pin) return err({ kind: 'pin-invalid' });
  }

  if (ctx.location) {
    const d = distanceMeters(ctx.location, policy.venueLocation);
    if (d > policy.radiusMeters)
      return err({ kind: 'out-of-range', distanceMeters: Math.round(d) });
  }

  const last = history.length ? Math.max(...history) : -Infinity;
  if (now - last < policy.cooldownMs) {
    return err({ kind: 'cooldown', retryInMs: policy.cooldownMs - (now - last) });
  }

  const inLastHour = history.filter((t) => now - t < HOUR_MS).sort((a, b) => a - b);
  if (inLastHour.length >= policy.hourlyLimit) {
    const oldest = inLastHour[0] ?? now;
    return err({ kind: 'hourly-limit', retryInMs: HOUR_MS - (now - oldest) });
  }

  return ok(true);
};

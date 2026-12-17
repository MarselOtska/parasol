import type { Localized } from './locale';
import type { Money } from './money';

export type ZoneId = string & { readonly __brand: 'ZoneId' };
export type SpotId = string & { readonly __brand: 'SpotId' };
export type MenuItemId = string & { readonly __brand: 'MenuItemId' };

export interface LatLng {
  readonly lat: number;
  readonly lng: number;
}

/** A group of spots served by the same waiters: front row, pool, bar. */
export interface Zone {
  readonly id: ZoneId;
  readonly name: string;
  readonly waiter: string;
}

/** A sunbed, umbrella or bar table. Each one carries its own QR code. */
export interface Spot {
  readonly id: SpotId;
  readonly number: number;
  readonly zoneId: ZoneId;
  readonly kind: 'sunbed' | 'umbrella' | 'table';
  /** Optional PIN printed under the umbrella, for venues that want one. */
  readonly pin?: string;
}

/**
 * `goods` are food and drink. `service` lines (sunbed and umbrella rental)
 * can be billed as a service, which changes the receipt type.
 */
export type ItemKind = 'goods' | 'service';

export interface MenuItem {
  readonly id: MenuItemId;
  readonly category: 'drinks' | 'food' | 'rental';
  readonly kind: ItemKind;
  readonly price: Money;
  readonly name: Localized;
  readonly description: Localized;
}

/** Open-space safeguards: anyone walking past can scan a public QR code. */
export interface SpotPolicy {
  /** Minimum wait between two requests from one spot. */
  readonly cooldownMs: number;
  /** Maximum requests per spot per rolling hour. */
  readonly hourlyLimit: number;
  /** Requests are accepted only inside this radius of the venue. */
  readonly radiusMeters: number;
  readonly venueLocation: LatLng;
  readonly requirePin: boolean;
}

export interface Venue {
  readonly name: string;
  readonly zones: readonly Zone[];
  readonly spots: readonly Spot[];
  readonly menu: readonly MenuItem[];
  readonly policy: SpotPolicy;
}

export const findSpot = (venue: Venue, id: SpotId): Spot | undefined =>
  venue.spots.find((s) => s.id === id);

export const findZone = (venue: Venue, id: ZoneId): Zone | undefined =>
  venue.zones.find((z) => z.id === id);

export const findItem = (venue: Venue, id: MenuItemId): MenuItem | undefined =>
  venue.menu.find((m) => m.id === id);

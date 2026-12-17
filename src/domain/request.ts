import type { CartLine } from './cart';
import type { Money } from './money';
import type { ReceiptType } from './receipt';
import type { SpotId, ZoneId } from './venue';

export type RequestId = string & { readonly __brand: 'RequestId' };

export type RequestKind = 'call-waiter' | 'bill' | 'order';
export type RequestStatus = 'queued' | 'acknowledged' | 'done';

export interface OrderDetails {
  readonly lines: readonly CartLine[];
  readonly total: Money;
  readonly receipt: ReceiptType;
}

/** Anything a guest sends from a spot. It lands in exactly one zone's queue. */
export interface ServiceRequest {
  readonly id: RequestId;
  readonly spotId: SpotId;
  readonly spotNumber: number;
  readonly zoneId: ZoneId;
  readonly kind: RequestKind;
  readonly createdAt: number;
  readonly status: RequestStatus;
  readonly order?: OrderDetails;
}

const NEXT: Readonly<Record<RequestStatus, RequestStatus>> = {
  queued: 'acknowledged',
  acknowledged: 'done',
  done: 'done',
};

export const advance = (r: ServiceRequest): ServiceRequest => ({ ...r, status: NEXT[r.status] });

/** A zone's queue: open requests only, oldest first (first come, first served). */
export const zoneQueue = (requests: readonly ServiceRequest[], zoneId: ZoneId): ServiceRequest[] =>
  requests
    .filter((r) => r.zoneId === zoneId && r.status !== 'done')
    .sort((a, b) => a.createdAt - b.createdAt);

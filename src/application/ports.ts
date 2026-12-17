import type { RequestId, ServiceRequest, SpotId } from '@/domain';

/** Ports: what the application needs from the outside world. Adapters live in /infrastructure. */

export interface Clock {
  now(): number;
}

export interface IdGenerator {
  next(): RequestId;
}

export interface RequestStore {
  all(): readonly ServiceRequest[];
  save(request: ServiceRequest): void;
  isFrozen(spotId: SpotId): boolean;
  setFrozen(spotId: SpotId, frozen: boolean): void;
  /** Returns an unsubscribe function. Fires after every change. */
  subscribe(listener: () => void): () => void;
}

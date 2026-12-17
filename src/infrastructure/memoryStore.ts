import type { Clock, IdGenerator, RequestStore } from '@/application/ports';
import type { RequestId, ServiceRequest, SpotId } from '@/domain';

/** In-memory adapter. Swap for an HTTP or WebSocket adapter without touching the UI. */
export const createMemoryStore = (seed: readonly ServiceRequest[] = []): RequestStore => {
  let requests: ServiceRequest[] = [...seed];
  const frozen = new Set<SpotId>();
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());

  return {
    all: () => requests,
    save(request) {
      const i = requests.findIndex((r) => r.id === request.id);
      requests =
        i === -1 ? [...requests, request] : requests.map((r, j) => (j === i ? request : r));
      emit();
    },
    isFrozen: (spotId) => frozen.has(spotId),
    setFrozen(spotId, value) {
      if (value) frozen.add(spotId);
      else frozen.delete(spotId);
      emit();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const systemClock: Clock = { now: () => Date.now() };

export const randomIds: IdGenerator = {
  next: () => crypto.randomUUID() as RequestId,
};

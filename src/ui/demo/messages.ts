import type { SubmitError } from '@/application/service';
import type { RequestKind } from '@/domain';

const seconds = (ms: number) => Math.max(1, Math.ceil(ms / 1000));

/** Guest-facing copy for every way a request can be refused: the problem and what to do next. */
export const describeError = (e: SubmitError): string => {
  switch (e.kind) {
    case 'cooldown':
      return `Your waiter already has your last request. You can send another in ${seconds(e.retryInMs)} s.`;
    case 'hourly-limit':
      return `This sunbed has sent the most requests allowed this hour. Try again in ${Math.ceil(e.retryInMs / 60000)} min, or wave.`;
    case 'frozen':
      return 'Your waiter has paused requests from this sunbed. Wave and they will come over.';
    case 'out-of-range':
      return `You seem to be ${e.distanceMeters} m from the beach. Requests work only at the venue.`;
    case 'pin-required':
      return 'Enter the PIN printed under your umbrella.';
    case 'pin-invalid':
      return 'That PIN does not match this umbrella. Check the tag and try again.';
    case 'empty-order':
      return 'Your order is empty. Add something from the menu first.';
    case 'unknown-spot':
      return 'This QR code is not linked to a sunbed. Ask a waiter for help.';
  }
};

export const SENT: Readonly<Record<RequestKind, string>> = {
  'call-waiter': 'Your waiter is on the way.',
  bill: 'The bill is coming to your sunbed.',
  order: 'Order sent. Sit back.',
};

export const KIND_LABEL: Readonly<Record<RequestKind, string>> = {
  'call-waiter': 'Call waiter',
  bill: 'Bill',
  order: 'Order',
};

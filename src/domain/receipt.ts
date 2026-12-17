import type { CartLine } from './cart';
import type { MenuItem } from './venue';

export type ReceiptType = 'service-receipt' | 'retail-receipt';

/**
 * A bill that holds only services (sunbed or umbrella rental) gets a service
 * receipt; anything with goods on it gets a retail receipt. Several
 * jurisdictions (Greece among them) require this distinction.
 */
export const classifyReceipt = (
  lines: readonly CartLine[],
  menu: readonly MenuItem[],
): ReceiptType => {
  const kinds = lines.map((l) => menu.find((m) => m.id === l.itemId)?.kind ?? 'goods');
  return kinds.length > 0 && kinds.every((k) => k === 'service')
    ? 'service-receipt'
    : 'retail-receipt';
};

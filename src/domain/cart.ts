import { addMoney, multiplyMoney, ZERO, type Money } from './money';
import type { MenuItem, MenuItemId } from './venue';

export const MAX_QTY_PER_LINE = 20;

export interface CartLine {
  readonly itemId: MenuItemId;
  readonly qty: number;
}

/** Immutable cart. Every operation returns a new cart. */
export interface Cart {
  readonly lines: readonly CartLine[];
}

export const emptyCart = (): Cart => ({ lines: [] });

const clamp = (qty: number) => Math.max(0, Math.min(MAX_QTY_PER_LINE, Math.trunc(qty)));

export const setQty = (cart: Cart, itemId: MenuItemId, qty: number): Cart => {
  const next = clamp(qty);
  const exists = cart.lines.some((l) => l.itemId === itemId);
  if (next === 0) return { lines: cart.lines.filter((l) => l.itemId !== itemId) };
  if (!exists) return { lines: [...cart.lines, { itemId, qty: next }] };
  return { lines: cart.lines.map((l) => (l.itemId === itemId ? { itemId, qty: next } : l)) };
};

export const qtyOf = (cart: Cart, itemId: MenuItemId): number =>
  cart.lines.find((l) => l.itemId === itemId)?.qty ?? 0;

export const addItem = (cart: Cart, itemId: MenuItemId): Cart =>
  setQty(cart, itemId, qtyOf(cart, itemId) + 1);

export const removeItem = (cart: Cart, itemId: MenuItemId): Cart =>
  setQty(cart, itemId, qtyOf(cart, itemId) - 1);

export const itemCount = (cart: Cart): number => cart.lines.reduce((n, l) => n + l.qty, 0);

/** Lines whose item is no longer on the menu are ignored rather than crashing the total. */
export const cartTotal = (cart: Cart, menu: readonly MenuItem[]): Money =>
  cart.lines.reduce((sum, line) => {
    const item = menu.find((m) => m.id === line.itemId);
    return item ? addMoney(sum, multiplyMoney(item.price, line.qty)) : sum;
  }, ZERO);

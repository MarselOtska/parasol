/**
 * Money is stored as integer minor units (cents) to avoid floating-point drift.
 * One currency per venue; mixing currencies is a programming error.
 */
export type Currency = 'EUR';

export interface Money {
  readonly cents: number;
  readonly currency: Currency;
}

export const money = (cents: number, currency: Currency = 'EUR'): Money => {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new RangeError(`Money must be a non-negative integer of cents, got ${cents}`);
  }
  return { cents, currency };
};

export const ZERO: Money = money(0);

export const addMoney = (a: Money, b: Money): Money => {
  if (a.currency !== b.currency) throw new TypeError('Cannot add different currencies');
  return money(a.cents + b.cents, a.currency);
};

export const multiplyMoney = (a: Money, factor: number): Money =>
  money(a.cents * factor, a.currency);

export const formatMoney = (m: Money, locale = 'en'): string =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: m.currency }).format(m.cents / 100);

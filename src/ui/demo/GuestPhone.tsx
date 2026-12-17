import { BellRing, Minus, Plus, ReceiptText, Send } from 'lucide-react';
import { useState } from 'react';
import {
  addItem,
  cartTotal,
  emptyCart,
  formatMoney,
  itemCount,
  LOCALE_NAMES,
  LOCALES,
  localize,
  qtyOf,
  removeItem,
  resolveLocale,
  type Cart,
  type Locale,
  type MenuItem,
  type RequestKind,
} from '@/domain';
import { describeError, SENT } from './messages';
import { useDemo } from './demoContext';

type Category = MenuItem['category'];

const CATEGORY: Readonly<Record<Category, string>> = {
  drinks: 'Drinks',
  food: 'Food',
  rental: 'Sunbeds',
};

interface Status {
  readonly tone: 'ok' | 'error';
  readonly text: string;
}

/** What the guest sees after scanning the QR code on their sunbed. */
export function GuestPhone() {
  const { venue, service, spot } = useDemo();
  const [locale, setLocale] = useState<Locale>(() => resolveLocale(navigator.languages ?? []));
  const [category, setCategory] = useState<Category>('drinks');
  const [cart, setCart] = useState<Cart>(emptyCart);
  const [status, setStatus] = useState<Status | null>(null);

  const zone = venue.zones.find((z) => z.id === spot.zoneId);
  const items = venue.menu.filter((m) => m.category === category);
  const count = itemCount(cart);
  const money = (cents: Parameters<typeof formatMoney>[0]) => formatMoney(cents, locale);

  const send = (kind: RequestKind) => {
    const result = service.submit({ spotId: spot.id, kind, ...(kind === 'order' ? { cart } : {}) });
    if (result.ok) {
      setStatus({ tone: 'ok', text: SENT[kind] });
      if (kind === 'order') setCart(emptyCart());
    } else {
      setStatus({ tone: 'error', text: describeError(result.error) });
    }
  };

  return (
    <section className="phone phone--guest" aria-label={`Guest phone on sunbed ${spot.number}`}>
      <header className="phone__bar">
        <div>
          <p className="phone__venue">{venue.name}</p>
          <p className="phone__where data">
            Sunbed {spot.number} · {zone?.name}
          </p>
        </div>
        <label className="phone__lang">
          <span className="visually-hidden">Menu language</span>
          <select value={locale} onChange={(e) => setLocale(e.target.value as Locale)}>
            {LOCALES.map((l) => (
              <option key={l} value={l}>
                {LOCALE_NAMES[l]}
              </option>
            ))}
          </select>
        </label>
      </header>

      <div className="phone__quick">
        <button type="button" className="btn btn--sm" onClick={() => send('call-waiter')}>
          <BellRing size={16} strokeWidth={1.75} aria-hidden="true" /> Call waiter
        </button>
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => send('bill')}>
          <ReceiptText size={16} strokeWidth={1.75} aria-hidden="true" /> Bill, please
        </button>
      </div>

      <div className="phone__tabs" role="tablist" aria-label="Menu sections">
        {(Object.keys(CATEGORY) as Category[]).map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={category === c}
            className="phone__tab"
            onClick={() => setCategory(c)}
          >
            {CATEGORY[c]}
          </button>
        ))}
      </div>

      <ul className="phone__menu" lang={locale}>
        {items.map((item) => {
          const qty = qtyOf(cart, item.id);
          const name = localize(item.name, locale);
          return (
            <li key={item.id} className="menu-row">
              <div className="menu-row__text">
                <p className="menu-row__name">{name}</p>
                <p className="menu-row__desc">{localize(item.description, locale)}</p>
              </div>
              <span className="menu-row__price data">{money(item.price)}</span>
              <div className="stepper">
                <button
                  type="button"
                  aria-label={`Remove one ${name}`}
                  disabled={qty === 0}
                  onClick={() => setCart((c) => removeItem(c, item.id))}
                >
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span className="data" aria-live="polite" aria-label={`${qty} in order`}>
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label={`Add one ${name}`}
                  onClick={() => setCart((c) => addItem(c, item.id))}
                >
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <p
        className={`phone__status phone__status--${status?.tone ?? 'idle'}`}
        role="status"
        aria-live="polite"
      >
        {status?.text ?? 'Pick something, or call your waiter.'}
      </p>

      <button
        type="button"
        className="btn phone__send"
        disabled={count === 0}
        onClick={() => send('order')}
      >
        <Send size={16} strokeWidth={1.75} aria-hidden="true" />
        {count === 0
          ? 'Your order is empty'
          : `Send ${count} to sunbed ${spot.number} · ${money(cartTotal(cart, venue.menu))}`}
      </button>
    </section>
  );
}

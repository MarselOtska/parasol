import { useGSAP } from '@gsap/react';
import { BadgeCheck, CreditCard, Nfc } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  cartTotal,
  classifyReceipt,
  formatMoney,
  localize,
  type CartLine,
  type MenuItemId,
} from '@/domain';
import { MENU } from '@/infrastructure/demoVenue';
import { Shore } from '../components/Shore';
import { gsap } from '../motion/gsap';

const line = (id: string, qty: number): CartLine => ({ itemId: id as MenuItemId, qty });

const BILLS = {
  rental: { label: 'Sunbed only', lines: [line('sunbed', 1), line('umbrella', 1)] },
  mixed: {
    label: 'Sunbed and drinks',
    lines: [line('sunbed', 1), line('freddo', 2), line('watermelon', 1)],
  },
} as const;

type BillKey = keyof typeof BILLS;

export function Payments() {
  const root = useRef<HTMLElement>(null);
  const [bill, setBill] = useState<BillKey>('mixed');
  const { lines } = BILLS[bill];
  const receipt = classifyReceipt(lines, MENU);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.receipt',
          { clipPath: 'inset(0% 0% 100% 0%)', y: -40 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.receipt-slot',
              start: 'top 80%',
              end: 'top 25%',
              scrub: 0.5,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section
      className="section section--sand pay"
      id="payments"
      ref={root}
      aria-labelledby="pay-title"
    >
      <Shore />
      <div className="wrap pay__grid">
        <div className="section__head">
          <h2 id="pay-title">Paid before the ice melts.</h2>
          <p className="lead">
            The waiter brings the payment to the sunbed: a card terminal, or tap-to-pay straight on
            their own phone. The receipt issues the moment the payment is approved.
          </p>
          <dl className="methods">
            <div>
              <dt>
                <CreditCard size={22} strokeWidth={1.5} aria-hidden="true" /> Card terminal at the
                sunbed
              </dt>
              <dd>The bill and the amount arrive on the terminal. No typing on wet hands.</dd>
            </div>
            <div>
              <dt>
                <Nfc size={22} strokeWidth={1.5} aria-hidden="true" /> Tap on the waiter&rsquo;s
                phone
              </dt>
              <dd>No terminal needed. The guest taps their card or phone on the waiter&rsquo;s.</dd>
            </div>
            <div>
              <dt>
                <BadgeCheck size={22} strokeWidth={1.5} aria-hidden="true" /> The right receipt,
                every time
              </dt>
              <dd>
                Sunbeds and umbrellas can be billed as a service. A bill with only rentals gets a
                service receipt, not a retail one.
              </dd>
            </div>
          </dl>
        </div>

        <div className="receipt-slot">
          <div className="seg" role="group" aria-label="Example bill">
            {(Object.keys(BILLS) as BillKey[]).map((k) => (
              <button key={k} type="button" aria-pressed={bill === k} onClick={() => setBill(k)}>
                {BILLS[k].label}
              </button>
            ))}
          </div>
          <div className="receipt-printer" aria-hidden="true" />
          <article className="receipt" aria-live="polite" aria-label="Example receipt">
            <p className="receipt__title">Kymata Beach Club</p>
            <p className="receipt__meta data">Sunbed 14 · Front row · demo</p>
            <p className={`receipt__type receipt__type--${receipt}`}>
              {receipt === 'service-receipt' ? 'Service receipt' : 'Retail receipt'}
            </p>
            <ul className="data">
              {lines.map((l) => {
                const item = MENU.find((m) => m.id === l.itemId);
                if (!item) return null;
                return (
                  <li key={l.itemId}>
                    <span>
                      {l.qty}× {localize(item.name, 'en')}
                    </span>
                    <span>{formatMoney({ ...item.price, cents: item.price.cents * l.qty })}</span>
                  </li>
                );
              })}
            </ul>
            <p className="receipt__total data">
              <span>Total</span>
              <span>{formatMoney(cartTotal({ lines }, MENU))}</span>
            </p>
            <p className="receipt__ok data">Approved · card ending 4242</p>
          </article>
        </div>
      </div>
      <Shore flip />
    </section>
  );
}

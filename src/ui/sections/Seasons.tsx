import { Check, Minus, Snowflake, Sun } from 'lucide-react';
import { useState } from 'react';
import { Shore } from '../components/Shore';

type Season = 'summer' | 'winter';
type Cell = boolean | string;

const PLANS = [
  { name: 'Free', price: 0, paid: false },
  { name: 'Standard', price: 29, paid: true },
  { name: 'Premium', price: 59, paid: true },
] as const;

const ROWS: readonly { label: string; cells: readonly [Cell, Cell, Cell] }[] = [
  { label: 'Sunbeds and tables with QR codes', cells: ['Up to 20', 'Unlimited', 'Unlimited'] },
  { label: 'Call a waiter, ask for the bill', cells: [true, true, true] },
  { label: 'Zones with their own waiters', cells: [false, true, true] },
  { label: 'Open-space safeguards', cells: [true, true, true] },
  { label: 'Guest ordering in 8 languages', cells: [false, false, true] },
  { label: 'Card payment at the sunbed', cells: [false, false, true] },
  { label: 'Service and retail receipts', cells: [false, false, true] },
];

const CellView = ({ value }: { value: Cell }) =>
  typeof value === 'string' ? (
    <span>{value}</span>
  ) : value ? (
    <Check size={18} strokeWidth={2} aria-label="Included" />
  ) : (
    <Minus size={18} strokeWidth={1.5} aria-label="Not included" />
  );

export function Seasons() {
  const [season, setSeason] = useState<Season>('summer');
  const winter = season === 'winter';

  return (
    <section className="section section--sand seasons" id="pricing" aria-labelledby="pricing-title">
      <Shore />
      <div className="wrap">
        <div className="section__head">
          <h2 id="pricing-title">Built for August. Patient in February.</h2>
          <p className="lead">
            Start free with up to 20 sunbeds. Upgrade when the season opens. Pause in winter and the
            venue drops back to the free edition, with your menu, your spots and your history
            waiting for May.
          </p>
          <div className="seg seg--season" role="group" aria-label="Show prices for">
            <button type="button" aria-pressed={!winter} onClick={() => setSeason('summer')}>
              <Sun size={16} aria-hidden="true" /> In season
            </button>
            <button type="button" aria-pressed={winter} onClick={() => setSeason('winter')}>
              <Snowflake size={16} aria-hidden="true" /> Winter pause
            </button>
          </div>
        </div>

        <div
          className="ledger-scroll"
          tabIndex={0}
          role="region"
          aria-label="Plans table, scrolls sideways on small screens"
        >
          <table className={`ledger${winter ? ' ledger--winter' : ''}`}>
            <caption className="visually-hidden">Plans and what each includes</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="visually-hidden">Feature</span>
                </th>
                {PLANS.map((p) => (
                  <th scope="col" key={p.name} className={p.paid ? 'is-paid' : undefined}>
                    <span className="ledger__plan">{p.name}</span>
                    <span className="ledger__price data">
                      €{winter ? 0 : p.price}
                      <small>/month</small>
                    </span>
                    {winter && p.paid && (
                      <span className="ledger__paused">Paused. Everything kept.</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.cells.map((c, i) => (
                    <td key={i} className={PLANS[i]?.paid ? 'is-paid' : undefined}>
                      <CellView value={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fineprint">Illustrative prices for this showcase build.</p>
      </div>
      <Shore flip />
    </section>
  );
}

import { useGSAP } from '@gsap/react';
import { useRef, useState } from 'react';
import { formatMoney, LOCALE_NAMES, LOCALES, localize, type Locale } from '@/domain';
import { MENU } from '@/infrastructure/demoVenue';
import { DESKTOP, gsap, MOBILE, ScrollTrigger } from '../motion/gsap';

const GREETING: Readonly<Record<Locale, string>> = {
  en: 'Hello',
  de: 'Hallo',
  it: 'Ciao',
  fr: 'Bonjour',
  es: 'Hola',
  el: 'Γεια σας',
  pl: 'Cześć',
  zh: '你好',
};

const SHOWN = MENU.filter((m) => ['freddo', 'lemonade', 'octopus', 'salad'].includes(m.id));

export function Languages() {
  const root = useRef<HTMLElement>(null);
  const [locale, setLocale] = useState<Locale>('en');
  const picked = useRef(false);

  useGSAP(
    () => {
      const follow = (self: ScrollTrigger) => {
        if (picked.current) return;
        const i = Math.min(LOCALES.length - 1, Math.floor(self.progress * LOCALES.length));
        setLocale(LOCALES[i] ?? 'en');
      };
      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: '+=1800',
          pin: true,
          onUpdate: follow,
        });
      });
      mm.add(MOBILE, () => {
        ScrollTrigger.create({
          trigger: '.lang__card',
          start: 'top 85%',
          end: 'bottom 15%',
          onUpdate: follow,
        });
      });
    },
    { scope: root },
  );

  const choose = (l: Locale) => {
    picked.current = true;
    setLocale(l);
  };

  return (
    <section className="section lang" id="languages" ref={root} aria-labelledby="lang-title">
      <div className="wrap lang__grid">
        <div className="section__head">
          <h2 id="lang-title">The menu speaks their language before they do.</h2>
          <p className="lead">
            A guest from Munich sees Deutsch. A family from Kraków sees Polski. The menu opens in
            the language of the phone, with every dish and cocktail described, and nobody has to
            point at a laminated card.
          </p>
          <div className="chips" role="group" aria-label="Preview the menu in">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                className="chip"
                aria-pressed={l === locale}
                onClick={() => choose(l)}
                lang={l}
              >
                {LOCALE_NAMES[l]}
              </button>
            ))}
          </div>
        </div>

        <div className="lang__side">
          <p className="lang__greeting" aria-hidden="true" key={locale} lang={locale}>
            {GREETING[locale]}
          </p>
          <article
            className="lang__card"
            aria-live="polite"
            aria-label={`Menu in ${LOCALE_NAMES[locale]}`}
          >
            <header className="lang__card-head">
              <span className="data">Sunbed 14</span>
              <span className="data">{LOCALE_NAMES[locale]}</span>
            </header>
            <ul key={locale} lang={locale}>
              {SHOWN.map((item) => (
                <li key={item.id}>
                  <div>
                    <p className="lang__name">{localize(item.name, locale)}</p>
                    <p className="lang__desc">{localize(item.description, locale)}</p>
                  </div>
                  <span className="data">{formatMoney(item.price, locale)}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

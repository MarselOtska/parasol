import {
  money,
  type MenuItem,
  type MenuItemId,
  type Spot,
  type SpotId,
  type Venue,
  type Zone,
  type ZoneId,
} from '@/domain';

/**
 * Demo data. The venue, the waiters and the menu are fictional and exist only
 * to drive the live demo and the scroll story.
 */
const zone = (id: string, name: string, waiter: string): Zone => ({
  id: id as ZoneId,
  name,
  waiter,
});

export const ZONES = {
  front: zone('front', 'Front row', 'Nikos'),
  pool: zone('pool', 'Pool deck', 'Eleni'),
  bar: zone('bar', 'Bar terrace', 'Marco'),
} as const;

const spotsFor = (z: Zone, from: number, to: number, kind: Spot['kind']): Spot[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({
    id: `spot-${from + i}` as SpotId,
    number: from + i,
    zoneId: z.id,
    kind,
    pin: String(1000 + (((from + i) * 7919) % 9000)),
  }));

const item = (
  id: string,
  category: MenuItem['category'],
  cents: number,
  name: MenuItem['name'],
  description: MenuItem['description'],
): MenuItem => ({
  id: id as MenuItemId,
  category,
  kind: category === 'rental' ? 'service' : 'goods',
  price: money(cents),
  name,
  description,
});

const asService = {
  en: 'Billed as a service.',
  de: 'Als Dienstleistung abgerechnet.',
  it: 'Fatturato come servizio.',
  fr: 'Facturé comme service.',
  es: 'Facturado como servicio.',
  el: 'Χρεώνεται ως υπηρεσία.',
  pl: 'Rozliczane jako usługa.',
  zh: '按服务计费。',
};

export const MENU: readonly MenuItem[] = [
  item(
    'freddo',
    'drinks',
    450,
    { en: 'Freddo espresso', de: 'Freddo Espresso', el: 'Φρέντο εσπρέσο', zh: '冰浓缩咖啡' },
    {
      en: 'Double shot, shaken over ice.',
      de: 'Doppelter Espresso, auf Eis geschüttelt.',
      it: 'Doppio espresso shakerato con ghiaccio.',
      fr: 'Double espresso secoué sur glace.',
      es: 'Doble espresso agitado con hielo.',
      el: 'Διπλός εσπρέσο, χτυπημένος με πάγο.',
      pl: 'Podwójne espresso wstrząśnięte z lodem.',
      zh: '双份浓缩，加冰摇匀。',
    },
  ),
  item(
    'lemonade',
    'drinks',
    550,
    {
      en: 'Frozen lemonade',
      de: 'Eis-Limonade',
      it: 'Limonata ghiacciata',
      fr: 'Citronnade glacée',
      es: 'Limonada granizada',
      el: 'Λεμονάδα γρανίτα',
      pl: 'Mrożona lemoniada',
      zh: '冰沙柠檬水',
    },
    {
      en: 'Fresh lemons, mint, crushed ice.',
      de: 'Frische Zitronen, Minze, Crushed Ice.',
      it: 'Limoni freschi, menta, ghiaccio tritato.',
      fr: 'Citrons frais, menthe, glace pilée.',
      es: 'Limones frescos, menta, hielo picado.',
      el: 'Φρέσκα λεμόνια, δυόσμος, θρυμματισμένος πάγος.',
      pl: 'Świeże cytryny, mięta, kruszony lód.',
      zh: '鲜柠檬、薄荷、碎冰。',
    },
  ),
  item(
    'spritz',
    'drinks',
    900,
    { en: 'Aperol spritz', el: 'Απερόλ σπριτς', zh: 'Aperol 气泡酒' },
    {
      en: 'Aperol, prosecco, a splash of soda.',
      de: 'Aperol, Prosecco, ein Spritzer Soda.',
      it: 'Aperol, prosecco, uno spruzzo di soda.',
      fr: 'Aperol, prosecco, un trait de soda.',
      es: 'Aperol, prosecco y un toque de soda.',
      el: 'Aperol, prosecco, λίγη σόδα.',
      pl: 'Aperol, prosecco, odrobina wody sodowej.',
      zh: 'Aperol、普罗塞克、少许苏打水。',
    },
  ),
  item(
    'octopus',
    'food',
    1600,
    {
      en: 'Grilled octopus',
      de: 'Gegrillter Oktopus',
      it: 'Polpo alla griglia',
      fr: 'Poulpe grillé',
      es: 'Pulpo a la parrilla',
      el: 'Χταπόδι στα κάρβουνα',
      pl: 'Grillowana ośmiornica',
      zh: '炭烤章鱼',
    },
    {
      en: 'Charcoal grill, lemon, oregano, olive oil.',
      de: 'Vom Holzkohlegrill, Zitrone, Oregano, Olivenöl.',
      it: "Alla brace, limone, origano, olio d'oliva.",
      fr: "Au charbon de bois, citron, origan, huile d'olive.",
      es: 'A la brasa, limón, orégano, aceite de oliva.',
      el: 'Στα κάρβουνα, λεμόνι, ρίγανη, ελαιόλαδο.',
      pl: 'Z grilla węglowego, cytryna, oregano, oliwa.',
      zh: '炭火烤制，配柠檬、牛至和橄榄油。',
    },
  ),
  item(
    'salad',
    'food',
    1100,
    {
      en: 'Greek salad',
      de: 'Griechischer Salat',
      it: 'Insalata greca',
      fr: 'Salade grecque',
      es: 'Ensalada griega',
      el: 'Χωριάτικη σαλάτα',
      pl: 'Sałatka grecka',
      zh: '希腊沙拉',
    },
    {
      en: 'Tomato, cucumber, feta, Kalamata olives.',
      de: 'Tomate, Gurke, Feta, Kalamata-Oliven.',
      it: 'Pomodoro, cetriolo, feta, olive Kalamata.',
      fr: 'Tomate, concombre, feta, olives de Kalamata.',
      es: 'Tomate, pepino, feta, aceitunas de Kalamata.',
      el: 'Ντομάτα, αγγούρι, φέτα, ελιές Καλαμών.',
      pl: 'Pomidor, ogórek, feta, oliwki Kalamata.',
      zh: '番茄、黄瓜、菲达奶酪、卡拉马塔橄榄。',
    },
  ),
  item(
    'watermelon',
    'food',
    800,
    {
      en: 'Watermelon slices',
      de: 'Wassermelone',
      it: 'Anguria a fette',
      fr: 'Pastèque en tranches',
      es: 'Sandía en rodajas',
      el: 'Καρπούζι σε φέτες',
      pl: 'Arbuz w plastrach',
      zh: '西瓜切片',
    },
    {
      en: 'Ice cold, for two.',
      de: 'Eiskalt, für zwei.',
      it: 'Ghiacciata, per due.',
      fr: 'Bien glacée, pour deux.',
      es: 'Bien fría, para dos.',
      el: 'Παγωμένο, για δύο.',
      pl: 'Lodowato zimny, dla dwojga.',
      zh: '冰镇，两人份。',
    },
  ),
  item(
    'sunbed',
    'rental',
    1500,
    {
      en: 'Sunbed, full day',
      de: 'Liege, ganzer Tag',
      it: 'Lettino, giornata intera',
      fr: 'Transat, journée complète',
      es: 'Tumbona, día completo',
      el: 'Ξαπλώστρα, όλη μέρα',
      pl: 'Leżak, cały dzień',
      zh: '沙滩躺椅，全天',
    },
    asService,
  ),
  item(
    'umbrella',
    'rental',
    1000,
    {
      en: 'Umbrella, full day',
      de: 'Sonnenschirm, ganzer Tag',
      it: 'Ombrellone, giornata intera',
      fr: 'Parasol, journée complète',
      es: 'Sombrilla, día completo',
      el: 'Ομπρέλα, όλη μέρα',
      pl: 'Parasol, cały dzień',
      zh: '遮阳伞，全天',
    },
    asService,
  ),
];

export const DEMO_SPOT_ID = 'spot-14' as SpotId;

export const createDemoVenue = (overrides: Partial<Venue['policy']> = {}): Venue => ({
  name: 'Kymata Beach Club (demo)',
  zones: Object.values(ZONES),
  spots: [
    ...spotsFor(ZONES.front, 1, 16, 'sunbed'),
    ...spotsFor(ZONES.pool, 17, 28, 'sunbed'),
    ...spotsFor(ZONES.bar, 29, 34, 'table'),
  ],
  menu: MENU,
  policy: {
    cooldownMs: 8_000,
    hourlyLimit: 12,
    radiusMeters: 300,
    venueLocation: { lat: 36.3932, lng: 25.4615 },
    requirePin: false,
    ...overrides,
  },
});

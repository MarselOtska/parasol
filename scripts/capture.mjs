// Review captures: run `npm run build && npm run preview -- --port 4173`, then `npm run shots`.
import { chromium } from '@playwright/test';
const out = process.argv[2];
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--enable-webgl', '--ignore-gpu-blocklist'],
});
const shots = [
  ['top', 0],
  ['zones', null],
  ['zones-mid', null],
  ['languages', null],
  ['payments', null],
  ['safety', null],
  ['pricing', null],
  ['demo', null],
  ['faq', null],
  ['end', null],
];
for (const [name, w, h] of [
  ['desktop', 1440, 900],
  ['mobile', 390, 844],
]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(process.env.URL ?? 'http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3200);
  for (const [s] of shots) {
    if (s !== 'top') {
      await page.evaluate((s) => {
        const max = document.documentElement.scrollHeight - innerHeight;
        let y;
        if (s === 'end') y = max;
        else if (s === 'zones-mid') {
          const el = document.getElementById('zones');
          y = el.getBoundingClientRect().top + scrollY + el.offsetHeight * 0.55;
        } else {
          const el = document.getElementById(s);
          y = el.getBoundingClientRect().top + scrollY - 20;
        }
        window.scrollTo(0, Math.min(y, max));
      }, s);
      await page.waitForTimeout(1500);
    }
    await page.screenshot({ path: `${out}/${name}-${s}.png` });
  }
  console.log(name, 'errors:', JSON.stringify(errors.slice(0, 5)));
  await page.close();
}
await browser.close();

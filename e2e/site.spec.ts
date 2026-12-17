import { expect, test } from '@playwright/test';

test.describe('landing page', () => {
  test('opens on the thesis with a working path to the demo', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Every sunbed is a table.');
    await expect(page.getByRole('link', { name: /Sunbed number 14/ })).toHaveAttribute(
      'href',
      '#demo',
    );
    await expect(page.getByRole('link', { name: 'Try the live demo' }).first()).toBeVisible();
  });

  test('previews the menu in another language', async ({ page }) => {
    await page.goto('./#languages');
    await page.getByRole('button', { name: 'Deutsch' }).click();
    await expect(page.getByText('Gegrillter Oktopus')).toBeVisible();
  });

  test('a guest order reaches the waiter queue', async ({ page }) => {
    await page.goto('./#demo');
    const guest = page.getByRole('region', { name: 'Guest phone on sunbed 14' });
    const waiter = page.getByRole('region', { name: /Waiter phone/ });
    await guest.getByRole('button', { name: 'Add one Freddo espresso' }).click();
    await guest.getByRole('button', { name: /Send 1 to sunbed 14/ }).click();
    await expect(waiter.getByText('No. 14')).toBeVisible();
    await expect(guest.getByRole('status')).toContainText('Order sent');
  });

  test('a scanned QR code for another sunbed routes to that zone', async ({ page }) => {
    await page.goto('./?spot=22#demo');
    await expect(page.getByRole('region', { name: 'Guest phone on sunbed 22' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Waiter phone for Pool deck' })).toBeVisible();
  });

  test('the safeguards demo refuses a second call', async ({ page }) => {
    await page.goto('./#safety');
    const call = page.locator('#safety').getByRole('button', { name: 'Call waiter' });
    await call.click();
    await call.click();
    await expect(page.locator('#safety')).toContainText('You can send another in');
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('shows every simulated call without scroll animation', async ({ page }) => {
    await page.goto('./#zones');
    await expect(page.locator('.beach .call').first()).toBeVisible();
    await expect(page.locator('.beach .call')).toHaveCount(6);
  });
});

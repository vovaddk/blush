import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const BASE = '/blush/';

test('loads under the base path without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
  page.on('pageerror', (err) => errors.push(err.message));

  const response = await page.goto(BASE);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Blush/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    /We produce\s*the best products/,
  );
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

for (const width of [375, 768, 1440]) {
  test(`has no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(BASE);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('has no serious or critical axe violations', async ({ page }) => {
  await page.goto(BASE);
  const { violations } = await new AxeBuilder({ page }).analyze();
  const blocking = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(blocking.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});

test('showreel dialog opens, steps through frames and closes with Escape', async ({ page }) => {
  await page.goto(BASE);
  await page.getByRole('button', { name: 'Play showreel' }).click();
  const dialog = page.getByRole('dialog', { name: 'Showreel' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('.is-active figcaption')).toContainText('1 / 5');
  await dialog.getByRole('button', { name: 'Next' }).click();
  await expect(dialog.locator('.is-active figcaption')).toContainText('2 / 5');
  await expect(dialog.getByRole('button', { name: 'Pause' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('newsletter form validates and shows a success state', async ({ page }) => {
  await page.goto(BASE);
  const email = page.getByLabel('E-mail');
  const subscribe = page.getByRole('button', { name: 'Subscribe' });
  await subscribe.click();
  await expect(page.locator('[data-newsletter-msg]')).toHaveText(/Enter your e-mail/);
  await email.fill('reader@example.com');
  await subscribe.click();
  await expect(page.locator('[data-newsletter-msg]')).toHaveText(/Subscribed/);
  expect(page.url()).not.toContain('reader');
});

test('mobile menu toggles from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(BASE);
  const toggle = page.getByRole('button', { name: 'Menu' });
  await expect(page.getByRole('link', { name: 'Portfolio' })).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('link', { name: 'Portfolio' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

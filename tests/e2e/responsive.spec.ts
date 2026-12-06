import { expect, test } from '@playwright/test';
import { locales, routes, type RouteKey } from '../../src/i18n/routes';

const urls = (Object.keys(routes) as RouteKey[]).flatMap((k) => locales.map((l) => routes[k][l]));

for (const width of [320, 375, 768, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const url of urls) {
      await page.goto(url);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over, `${url} overflows by ${over}px`).toBeLessThanOrEqual(0);
    }
  });
}

test('mobile menu works with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/nl/');
  const toggle = page.locator('[data-menu-open]');
  await toggle.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('#mobile-menu');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Hoe het werkt' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(toggle).toBeFocused();
});

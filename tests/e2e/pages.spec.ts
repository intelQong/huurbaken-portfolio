import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('brand page lists every colour token and serves the logo files', async ({ page, request }) => {
  await page.goto('/en/brand/');
  const css = readFileSync('src/styles/global.css', 'utf8');
  for (const name of ['polder', 'polder-700', 'baksteen', 'baksteen-600', 'zand', 'papier', 'inkt', 'mist']) {
    const hex = new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, 'i').exec(css)![1].toUpperCase();
    await expect(page.locator(`[data-swatch="${hex}"]`)).toBeVisible();
  }
  const links = await page.locator('[data-brand-download]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
  expect(links.length).toBeGreaterThanOrEqual(6);
  for (const href of links) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
    expect(res.headers()['content-type'], href).toContain('image/svg+xml');
  }
  for (const f of ['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/site.webmanifest']) {
    expect((await request.get(f)).status(), f).toBe(200);
  }
});

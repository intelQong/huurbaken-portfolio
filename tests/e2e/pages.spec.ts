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

import { alternate, locales, routes, type RouteKey } from '../../src/i18n/routes';

const SITE = 'https://huurbaken-nl.pages.dev';

for (const key of Object.keys(routes) as RouteKey[]) {
  for (const locale of locales) {
    const url = routes[key][locale];
    test(`${key} (${locale}) renders with one h1, alternates and a working language switch`, async ({ page }) => {
      const res = await page.goto(url);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      const alt = alternate(url)!;
      await expect(page.locator('link[rel=alternate][hreflang=nl]')).toHaveAttribute('href', SITE + alt.nl);
      await expect(page.locator('link[rel=alternate][hreflang=en]')).toHaveAttribute('href', SITE + alt.en);
      await expect(page.locator('[data-fictional-note]')).toBeVisible();
      const other = locale === 'nl' ? 'en' : 'nl';
      await page.locator('[data-lang-switch]:visible').first().click();
      await expect(page).toHaveURL(new RegExp(`${alt[other].replace(/\//g, '\\/')}$`));
    });
  }
}

test('unknown pages return a bilingual 404', async ({ page }) => {
  const res = await page.goto('/does-not-exist/');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('Deze pagina bestaat niet')).toBeVisible();
  await expect(page.getByText('This page doesn’t exist')).toBeVisible();
});

test('sitemap, robots.txt, llms.txt and OG images are served', async ({ request }) => {
  const index = await request.get('/sitemap-index.xml');
  expect(index.status()).toBe(200);
  const map = await (await request.get('/sitemap-0.xml')).text();
  for (const key of Object.keys(routes) as RouteKey[]) {
    if (key === 'thanks') { expect(map).not.toContain(routes.thanks.nl); continue; }
    for (const l of locales) expect(map, `${key} ${l}`).toContain(SITE + routes[key][l]);
  }
  expect(map).toContain('hreflang="en-GB"');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Disallow: /api/');
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  const llms = await (await request.get('/llms.txt')).text();
  expect(llms.startsWith('# Huurbaken')).toBe(true);
  for (const key of ['home', 'how', 'buy', 'about', 'faq', 'sell', 'contact', 'privacy'] as RouteKey[]) {
    for (const l of locales) expect(llms, `${key} ${l}`).toContain(SITE + routes[key][l]);
  }
  for (const l of locales) {
    const og = await request.get(`/og/${l}.png`);
    expect(og.status()).toBe(200);
    expect(og.headers()['content-type']).toContain('image/png');
  }
});

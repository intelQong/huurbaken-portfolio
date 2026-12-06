import { describe, expect, it } from 'vitest';
import { alternate, localeFromPath, locales, path, routes, type RouteKey } from '../../src/i18n/routes';

describe('routes', () => {
  it('builds localized paths', () => {
    expect(path('how', 'en')).toBe('/en/how-it-works/');
    expect(path('how', 'nl')).toBe('/nl/hoe-het-werkt/');
  });

  it('maps a path to its alternates, ignoring a trailing slash', () => {
    expect(alternate('/nl/hoe-het-werkt/')).toEqual({ nl: '/nl/hoe-het-werkt/', en: '/en/how-it-works/' });
    expect(alternate('/nl/')).toEqual({ nl: '/nl/', en: '/en/' });
    expect(alternate('/en')).toEqual({ nl: '/nl/', en: '/en/' });
    expect(alternate('/en/how-it-works')).toEqual({ nl: '/nl/hoe-het-werkt/', en: '/en/how-it-works/' });
  });

  it('preserves the query string', () => {
    expect(alternate('/nl/bedankt', '?ref=HB-ABCDE')).toEqual({
      nl: '/nl/bedankt/?ref=HB-ABCDE',
      en: '/en/thank-you/?ref=HB-ABCDE',
    });
  });

  it('returns null for unknown paths', () => {
    expect(alternate('/nope')).toBeNull();
  });

  it('detects the locale from a path', () => {
    expect(localeFromPath('/en/faq')).toBe('en');
    expect(localeFromPath('/nl/')).toBe('nl');
    expect(localeFromPath('/')).toBe('nl');
  });

  it('defines every route for every locale under its prefix', () => {
    for (const key of Object.keys(routes) as RouteKey[]) {
      for (const l of locales) expect(routes[key][l]).toMatch(new RegExp(`^/${l}/([a-z-]+/)?$`));
    }
    expect(Object.keys(routes)).toHaveLength(10);
  });
});

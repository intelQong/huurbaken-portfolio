export const locales = ['nl', 'en'] as const;
export type Locale = (typeof locales)[number];

export const routes = {
  home: { nl: '/nl/', en: '/en/' },
  how: { nl: '/nl/hoe-het-werkt/', en: '/en/how-it-works/' },
  buy: { nl: '/nl/wat-wij-kopen/', en: '/en/what-we-buy/' },
  about: { nl: '/nl/over-ons/', en: '/en/about/' },
  faq: { nl: '/nl/veelgestelde-vragen/', en: '/en/faq/' },
  sell: { nl: '/nl/verkopen/', en: '/en/sell/' },
  thanks: { nl: '/nl/bedankt/', en: '/en/thank-you/' },
  contact: { nl: '/nl/contact/', en: '/en/contact/' },
  privacy: { nl: '/nl/privacy/', en: '/en/privacy/' },
  brand: { nl: '/nl/merk/', en: '/en/brand/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export const path = (key: RouteKey, locale: Locale): string => routes[key][locale];

const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

export function routeKeyFromPath(pathname: string): RouteKey | null {
  const p = strip(pathname);
  for (const key of Object.keys(routes) as RouteKey[]) {
    if (locales.some((l) => strip(routes[key][l]) === p)) return key;
  }
  return null;
}

export function alternate(pathname: string, search = ''): Record<Locale, string> | null {
  const key = routeKeyFromPath(pathname);
  if (!key) return null;
  return { nl: routes[key].nl + search, en: routes[key].en + search };
}

export const localeFromPath = (pathname: string): Locale =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'nl';

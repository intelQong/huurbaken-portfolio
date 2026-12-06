import type { Locale } from './routes';

const nl = {
  langName: 'Nederlands',
  switchTo: 'Switch to English',
  switchLabel: 'EN',
  skip: 'Naar de inhoud',
  nav: {
    how: 'Hoe het werkt',
    buy: 'Wat wij kopen',
    about: 'Over ons',
    faq: 'Vragen',
    contact: 'Contact',
  },
  cta: 'Vraag een bod aan',
  menu: 'Menu',
  closeMenu: 'Menu sluiten',
  mainNav: 'Hoofdmenu',
  footer: {
    tagline: 'Wij kopen verhuurde woningen en gebouwen rechtstreeks van eigenaren. Huurders blijven gewoon wonen.',
    company: 'Bedrijf',
    help: 'Hulp',
    contactHeading: 'Contact',
    privacy: 'Privacy',
    brand: 'Merkrichtlijnen',
    fictional:
      'Huurbaken is een fictief bedrijf, gemaakt voor een ontwerpopdracht. Alle cijfers, namen, reviews en adressen zijn testgegevens.',
    rights: 'Alle rechten voorbehouden.',
  },
  address: ['Oudegracht 120', '3511 AW Utrecht'],
  phone: '+31 30 000 0000',
  email: 'hallo@huurbaken.example',
  hours: 'Ma–vr 9:00–17:30',
} ;

export type UiStrings = typeof nl;

const en: UiStrings = {
  langName: 'English',
  switchTo: 'Schakel naar Nederlands',
  switchLabel: 'NL',
  skip: 'Skip to content',
  nav: {
    how: 'How it works',
    buy: 'What we buy',
    about: 'About',
    faq: 'FAQ',
    contact: 'Contact',
  },
  cta: 'Get an offer',
  menu: 'Menu',
  closeMenu: 'Close menu',
  mainNav: 'Main navigation',
  footer: {
    tagline: 'We buy rented homes and buildings directly from their owners. Tenants simply stay.',
    company: 'Company',
    help: 'Help',
    contactHeading: 'Contact',
    privacy: 'Privacy',
    brand: 'Brand guidelines',
    fictional:
      'Huurbaken is a fictional company created for a design challenge. All figures, names, reviews and addresses are test data.',
    rights: 'All rights reserved.',
  },
  address: ['Oudegracht 120', '3511 AW Utrecht, the Netherlands'],
  phone: '+31 30 000 0000',
  email: 'hello@huurbaken.example',
  hours: 'Mon–Fri 9:00–17:30',
};

export const ui: Record<Locale, UiStrings> = { nl, en };
export const t = (locale: Locale): UiStrings => ui[locale];

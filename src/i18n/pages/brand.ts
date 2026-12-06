import type { Locale } from '../routes';

export const COLORS = [
  { token: 'polder', hex: '#1F3D36', rgb: '31 61 54', role: { nl: 'Primair. Koppen, knoppen, header, footer.', en: 'Primary. Headings, buttons, header, footer.' } },
  { token: 'polder-700', hex: '#2C5449', rgb: '44 84 73', role: { nl: 'Secundaire vlakken en hover.', en: 'Secondary surfaces and hover.' } },
  { token: 'baksteen', hex: '#C2562F', rgb: '194 86 47', role: { nl: 'Het baken: het topteken in het logo en kleine accenten.', en: 'The beacon: the logo topmark and small accents.' } },
  { token: 'lantaarn', hex: '#F2C27A', rgb: '242 194 122', role: { nl: 'Het licht in de ramen: knoppen op donkergroen.', en: 'The light in the windows: buttons on dark green.' } },
  { token: 'zand', hex: '#E7DCC8', rgb: '231 220 200', role: { nl: 'Lijnen, randen, warme vlakken.', en: 'Rules, borders, warm surfaces.' } },
  { token: 'papier', hex: '#F3F4EF', rgb: '243 244 239', role: { nl: 'Achtergrond: koel kalkwit.', en: 'Background: cool lime-wash white.' } },
  { token: 'inkt', hex: '#16211E', rgb: '22 33 30', role: { nl: 'Lopende tekst.', en: 'Body text.' } },
  { token: 'mist', hex: '#5E6B66', rgb: '94 107 102', role: { nl: 'Secundaire tekst, bijschriften.', en: 'Secondary text, captions.' } },
] as const;

export const LOGO_FILES = [
  { file: 'huurbaken-logo.svg', bg: 'light' },
  { file: 'huurbaken-logo-light.svg', bg: 'dark' },
  { file: 'huurbaken-logo-stacked.svg', bg: 'light' },
  { file: 'huurbaken-mark.svg', bg: 'light' },
  { file: 'huurbaken-mark-light.svg', bg: 'dark' },
  { file: 'huurbaken-icon.svg', bg: 'light' },
] as const;

const nl = {
  title: 'Merkrichtlijnen',
  description: 'Het Huurbaken-merk: logo, kleuren, typografie, beeld en toon. Met downloads van alle logobestanden.',
  h1: 'Merkrichtlijnen',
  intro: 'Huurbaken betekent letterlijk een baken voor huur: een vast punt voor eigenaren die hun verhuurde pand willen verkopen. Het merk is rustig, Nederlands en betrouwbaar. Eén warm licht op een donkergroene gevel.',
  logo: {
    h2: 'Logo',
    concept: 'Twee Nederlandse geveltjes, verbonden tot een H. Ertussen staat een baken, zoals de houten zeebakens langs de Waddenkust: een mast met een verlicht ruitvormig topteken in baksteenrood. Het herkenningspunt dat eigenaren veilig de haven in leidt.',
    variants: 'Logovarianten',
    download: 'Download SVG',
    names: {
      'huurbaken-logo.svg': 'Primair, horizontaal',
      'huurbaken-logo-light.svg': 'Horizontaal, op donker',
      'huurbaken-logo-stacked.svg': 'Gestapeld',
      'huurbaken-mark.svg': 'Beeldmerk',
      'huurbaken-mark-light.svg': 'Beeldmerk, op donker',
      'huurbaken-icon.svg': 'App-icoon en favicon',
    } as Record<string, string>,
    favicons: 'Favicons: favicon.ico (16, 32, 48 px), favicon.svg, apple-touch-icon.png (180 px), icon-192.png, icon-512.png.',
  },
  space: { h2: 'Vrije ruimte en minimale grootte', clear: 'Houd rondom het logo minimaal de breedte van het ruitvormige topteken vrij, twee keer.', min: 'Minimale breedte van het horizontale logo: 120 px op scherm, 30 mm in druk. Het losse beeldmerk werkt vanaf 16 px.' },
  donts: {
    h2: 'Niet doen',
    items: ['Niet van kleur veranderen', 'Niet uitrekken of vervormen', 'Geen schaduwen of effecten', 'Niet op een drukke foto', 'Niet draaien', 'Niet als omtrek gebruiken'],
  },
  color: { h2: 'Kleur', intro: 'Donkergroen draagt het merk, baksteenrood is het baken en gebruiken we spaarzaam. Alle tekstcombinaties halen WCAG AA.' },
  type: {
    h2: 'Typografie',
    display: 'Fraunces, 600. Voor koppen en het woordmerk. Een zachte, warme serif met optische maten.',
    body: 'Public Sans, 400 en 600. Voor lopende tekst en interface. Neutraal, goed leesbaar, met een betrouwbare uitstraling.',
    scale: 'Schaal',
    sample: 'Verkoop verhuurd. Huurders blijven.',
    bodySample: 'Wij kopen uw pand in verhuurde staat. Huurcontracten lopen ongewijzigd door en uw huurders krijgen één nieuw aanspreekpunt.',
  },
  imagery: {
    h2: 'Beeld',
    items: ['Echte Nederlandse straten: grachtenpanden, rijtjeshuizen, portiekflats.', 'Warm, natuurlijk licht. Geen zware filters.', 'Mensen alleen als bewoners in hun eigen omgeving, nooit geposeerd.', 'Geen stockfoto’s van handdrukken, sleutels of zakenmensen.'],
  },
  voice: {
    h2: 'Toon',
    items: ['Direct en warm. Korte zinnen.', 'In het Nederlands zeggen we "u": onze doelgroep is eigenaren.', 'Eerlijk over prijs: een verhuurde woning brengt minder op dan een lege. Geen "hoogste prijs"-beloftes.', 'Geen hype, geen uitroeptekens, geen jargon.'],
  },
};

export type BrandStrings = typeof nl;

const en: BrandStrings = {
  title: 'Brand guidelines',
  description: 'The Huurbaken brand: logo, colour, typography, imagery and voice. With downloads of every logo file.',
  h1: 'Brand guidelines',
  intro: 'Huurbaken literally means a beacon for rent: a fixed point for owners who want to sell their rented property. The brand is calm, Dutch and dependable. One warm light on a dark green gable.',
  logo: {
    h2: 'Logo',
    concept: 'Two Dutch gables joined into an H. Between them stands a baken, like the wooden sea beacons along the Wadden coast: a mast with a lit diamond topmark in brick red. The landmark that guides owners safely into harbour.',
    variants: 'Logo variants',
    download: 'Download SVG',
    names: {
      'huurbaken-logo.svg': 'Primary, horizontal',
      'huurbaken-logo-light.svg': 'Horizontal, on dark',
      'huurbaken-logo-stacked.svg': 'Stacked',
      'huurbaken-mark.svg': 'Mark',
      'huurbaken-mark-light.svg': 'Mark, on dark',
      'huurbaken-icon.svg': 'App icon and favicon',
    },
    favicons: 'Favicons: favicon.ico (16, 32, 48 px), favicon.svg, apple-touch-icon.png (180 px), icon-192.png, icon-512.png.',
  },
  space: { h2: 'Clear space and minimum size', clear: 'Keep at least twice the width of the diamond topmark free around the logo.', min: 'Minimum width of the horizontal logo: 120 px on screen, 30 mm in print. The mark on its own works from 16 px.' },
  donts: {
    h2: 'Don’t',
    items: ['Don’t recolour it', 'Don’t stretch or distort it', 'No shadows or effects', 'Not on a busy photo', 'Don’t rotate it', 'Don’t use it as an outline'],
  },
  color: { h2: 'Colour', intro: 'Dark green carries the brand; brick red is the beacon and is used sparingly. Every text pairing passes WCAG AA.' },
  type: {
    h2: 'Typography',
    display: 'Fraunces, 600. For headings and the wordmark. A soft, warm serif with optical sizes.',
    body: 'Public Sans, 400 and 600. For body text and interface. Neutral, highly legible, with a dependable tone.',
    scale: 'Scale',
    sample: 'Sell rented. Tenants stay.',
    bodySample: 'We buy your property with the tenants in place. Tenancies continue unchanged and your tenants get one new point of contact.',
  },
  imagery: {
    h2: 'Imagery',
    items: ['Real Dutch streets: canal houses, terraced homes, walk-up blocks.', 'Warm, natural light. No heavy filters.', 'People only as residents in their own surroundings, never posed.', 'No stock photos of handshakes, keys or business people.'],
  },
  voice: {
    h2: 'Voice',
    items: ['Direct and warm. Short sentences.', 'In Dutch we use the formal "u": our audience is property owners.', 'Honest about price: a rented home sells for less than a vacant one. No "top price" promises.', 'No hype, no exclamation marks, no jargon.'],
  },
};

export const brand: Record<Locale, BrandStrings> = { nl, en };

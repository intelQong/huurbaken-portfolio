import type { Locale } from '../routes';

const nl = {
  title: 'Huurbaken | Verkoop uw verhuurde woning, huurders blijven wonen',
  description:
    'Huurbaken koopt verhuurde woningen en gebouwen rechtstreeks van eigenaren. Geen bezichtigingen, geen makelaarskosten, en uw huurders blijven gewoon wonen.',
  hero: {
    h1: 'Verkoop uw verhuurde woning. Uw huurders blijven gewoon wonen.',
    sub: 'Huurbaken koopt verhuurde woningen, appartementengebouwen en hele portefeuilles rechtstreeks van eigenaren. Zonder bezichtigingen, zonder makelaar, en met een vaste afspraak over de datum.',
  },
  paths: {
    h2: 'Twee manieren om een verhuurd pand te verkopen',
    scale: 'weken',
    market: {
      name: 'Op de vrije markt',
      total: '7 maanden of langer',
      steps: [
        { t: 'Wachten tot de huurder vertrekt', w: 8, unknown: true, d: 'onbekend, vaak jaren' },
        { t: 'Opknappen en makelaar kiezen', w: 6, d: '4 tot 8 weken' },
        { t: 'Bezichtigingen', w: 6, d: '4 tot 8 weken' },
        { t: 'Onderhandelen en financiering', w: 3, d: '2 tot 4 weken' },
        { t: 'Notaris', w: 6, d: '4 tot 8 weken' },
      ],
      notes: ['1 tot 2% makelaarscourtage', 'Huurinkomsten vallen weg tijdens leegstand'],
    },
    us: {
      name: 'Aan Huurbaken',
      total: '6 weken',
      steps: [
        { t: 'Aanvraag en gesprek', w: 0.6, d: 'dag 1 tot 3' },
        { t: 'Schriftelijk bod', w: 1, d: 'binnen 5 werkdagen' },
        { t: 'Notaris op uw datum', w: 4.4, d: 'vanaf week 2' },
      ],
      notes: ['Geen kosten', 'Huurders blijven wonen'],
    },
  },
  context: {
    h2: 'De regels veranderden. Uw huurders hoeven daar niets van te merken.',
    p: [
      'Sinds de Wet betaalbare huur en de hogere box 3-heffing verkopen veel particuliere verhuurders hun woningen. Dat is begrijpelijk, maar een verkoop op de vrije markt betekent vaak leegstand afwachten, bezichtigingen met bewoners, en maanden onzekerheid.',
      'Wij kopen uw pand in verhuurde staat. Huurcontracten lopen ongewijzigd door, de huur blijft gelijk en uw huurders krijgen één nieuw aanspreekpunt. Eerlijk is eerlijk: een verhuurde woning brengt minder op dan een lege. Daar staat tegenover dat u snel, zeker en zonder gedoe verkoopt.',
    ],
    photoAlt: 'Grachtenpanden aan de Oudegracht in Utrecht op een zonnige ochtend',
  },
  how: {
    h2: 'Zo werkt het',
    link: 'Bekijk het hele proces',
    steps: [
      { t: 'U laat uw gegevens achter', d: 'Postcode, type pand en hoe wij u kunnen bereiken. Dat kost twee minuten.' },
      { t: 'Wij doen een onderbouwd bod', d: 'Na een kort gesprek en een blik op de huurcontracten. Binnen vijf werkdagen, schriftelijk.' },
      { t: 'U kiest de datum bij de notaris', d: 'Wij regelen de rest, inclusief de brief aan uw huurders. U betaalt geen makelaarskosten.' },
    ],
  },
  why: {
    h2: 'Waarom eigenaren aan ons verkopen',
    photoAlt: 'Een bewoner stapt op haar fiets voor een historische poort in Haarlem',
    points: [
      { t: 'Uw huurders blijven', d: 'Wij nemen bestaande huurcontracten over zoals ze zijn. Niemand hoeft te verhuizen.' },
      { t: 'Geen bezichtigingen', d: 'We beoordelen op basis van gegevens en, alleen als het nodig is, één kort bezoek.' },
      { t: 'Zekerheid binnen een week', d: 'Een vast bod zonder voorbehoud van financiering. Wij kopen met eigen vermogen.' },
      { t: 'Geen kosten voor u', d: 'Geen makelaarscourtage, geen taxatiekosten. Ook de notaris betalen wij.' },
    ],
  },
  buy: {
    h2: 'Wat wij kopen',
    intro: 'Van één verhuurde eengezinswoning tot een portefeuille van honderden adressen, in heel Nederland.',
    link: 'Meer over wat wij kopen',
    items: [
      { t: 'Eengezinswoningen', d: 'Rijtjeshuizen, hoekwoningen en twee-onder-een-kap, verhuurd in de sociale, midden- of vrije sector.' },
      { t: 'Appartementen', d: 'Losse appartementen in een VvE of hele portiekflats, ook met erfpacht.' },
      { t: 'Appartementen\u00adgebouwen', d: 'Complete complexen, ook als een deel van de woningen leegstaat.' },
      { t: 'Wonen en winkel', d: 'Panden met een winkel of horeca beneden en woningen erboven.' },
      { t: 'Portefeuilles', d: 'Meerdere panden tegelijk, met één bod en één overdracht.' },
    ],
  },
  proof: {
    figures: [
      { n: '€ 140 mln', l: 'aangekocht sinds 2016' },
      { n: '1.100+', l: 'woningen overgenomen' },
      { n: '5 werkdagen', l: 'tot een schriftelijk bod' },
    ],
    quote:
      'Ik verhuurde al twintig jaar drie woningen in Utrecht. Huurbaken heeft alles in één keer overgenomen, en mijn huurders hebben er niets van gemerkt behalve een nieuwe naam op het huurbriefje.',
    author: 'Marieke de Vries',
    role: 'verkocht drie woningen in Utrecht',
    more: [
      { q: 'Duidelijk bod, geen verrassingen bij de notaris.', a: 'Ahmed Benali, Rotterdam' },
      { q: 'Binnen zes weken van eerste telefoontje tot overdracht.', a: 'Familie Jansen, Zwolle' },
    ],
  },
  faq: {
    h2: 'Veelgestelde vragen',
    link: 'Alle vragen',
    items: [
      { q: 'Moeten mijn huurders verhuizen?', a: 'Nee. Wij nemen het huurcontract over zoals het is. De huur, de voorwaarden en de opzegtermijnen blijven gelijk.' },
      { q: 'Hoe bepalen jullie de prijs?', a: 'We kijken naar de huurinkomsten, de WOZ-waarde, het puntensysteem en de staat van onderhoud. In ons bod ziet u precies hoe we tot het bedrag komen.' },
      { q: 'Zit ik ergens aan vast?', a: 'Nee. Een bod aanvragen is vrijblijvend. Pas bij het tekenen van de koopovereenkomst gaat u een verplichting aan.' },
      { q: 'In welke regio’s kopen jullie?', a: 'In heel Nederland, met de meeste aankopen in de Randstad, Utrecht, Gelderland en Noord-Brabant.' },
    ],
  },
  final: {
    h2: 'Benieuwd wat uw verhuurde pand waard is?',
    p: 'Vraag vrijblijvend een bod aan. U hoort binnen één werkdag van ons.',
    orCall: 'Of bel',
  },
};

export type HomeStrings = typeof nl;

const en: HomeStrings = {
  title: 'Huurbaken | Sell your rented home, your tenants stay',
  description:
    'Huurbaken buys rented homes and buildings directly from their owners. No viewings, no agent fees, and your tenants simply stay.',
  hero: {
    h1: 'Sell your rented home. Your tenants simply stay.',
    sub: 'Huurbaken buys rented homes, apartment buildings and whole portfolios directly from their owners. No viewings, no agent, and a completion date you agree with us.',
  },
  paths: {
    h2: 'Two ways to sell a rented property',
    scale: 'weeks',
    market: {
      name: 'On the open market',
      total: '7 months or more',
      steps: [
        { t: 'Waiting for the tenant to leave', w: 8, unknown: true, d: 'unknown, often years' },
        { t: 'Renovating and choosing an agent', w: 6, d: '4 to 8 weeks' },
        { t: 'Viewings', w: 6, d: '4 to 8 weeks' },
        { t: 'Negotiation and financing', w: 3, d: '2 to 4 weeks' },
        { t: 'Notary', w: 6, d: '4 to 8 weeks' },
      ],
      notes: ['1 to 2% agent commission', 'No rental income while vacant'],
    },
    us: {
      name: 'To Huurbaken',
      total: '6 weeks',
      steps: [
        { t: 'Request and call', w: 0.6, d: 'days 1 to 3' },
        { t: 'Written offer', w: 1, d: 'within 5 working days' },
        { t: 'Notary on your date', w: 4.4, d: 'from week 2' },
      ],
      notes: ['No costs', 'Tenants stay'],
    },
  },
  context: {
    h2: 'The rules changed. Your tenants don’t have to notice.',
    p: [
      'Since the Affordable Rent Act and the higher box 3 tax, many private landlords in the Netherlands are selling. That makes sense, but selling on the open market often means waiting for a vacancy, viewings with residents, and months of uncertainty.',
      'We buy your property with the tenants in place. Tenancies continue unchanged, the rent stays the same and your tenants get one new point of contact. To be fair: a rented home sells for less than a vacant one. In return, you sell quickly, with certainty and without the hassle.',
    ],
    photoAlt: 'Canal houses along the Oudegracht in Utrecht on a sunny morning',
  },
  how: {
    h2: 'How it works',
    link: 'See the whole process',
    steps: [
      { t: 'You leave your details', d: 'Postcode, property type and how we can reach you. It takes two minutes.' },
      { t: 'We make a reasoned offer', d: 'After a short call and a look at the tenancy agreements. Within five working days, in writing.' },
      { t: 'You choose the notary date', d: 'We handle the rest, including the letter to your tenants. You pay no agent fees.' },
    ],
  },
  why: {
    h2: 'Why owners sell to us',
    photoAlt: 'A resident gets on her bicycle in front of a historic gateway in Haarlem',
    points: [
      { t: 'Your tenants stay', d: 'We take over existing tenancy agreements as they are. Nobody has to move.' },
      { t: 'No viewings', d: 'We assess the property from its data and, only if needed, one short visit.' },
      { t: 'Certainty within a week', d: 'A firm offer with no financing condition. We buy with our own capital.' },
      { t: 'No costs for you', d: 'No agent commission, no valuation fees. We pay the notary too.' },
    ],
  },
  buy: {
    h2: 'What we buy',
    intro: 'From a single rented family home to a portfolio of hundreds of addresses, anywhere in the Netherlands.',
    link: 'More about what we buy',
    items: [
      { t: 'Family homes', d: 'Terraced, corner and semi-detached houses, let in the social, mid-rent or free sector.' },
      { t: 'Apartments', d: 'Single apartments in an owners’ association or whole walk-up blocks, leasehold included.' },
      { t: 'Apartment buildings', d: 'Complete complexes, even when some of the homes are vacant.' },
      { t: 'Homes above shops', d: 'Buildings with a shop or restaurant downstairs and homes above.' },
      { t: 'Portfolios', d: 'Several properties at once, with one offer and one transfer.' },
    ],
  },
  proof: {
    figures: [
      { n: '€140m', l: 'acquired since 2016' },
      { n: '1,100+', l: 'homes taken over' },
      { n: '5 working days', l: 'to a written offer' },
    ],
    quote:
      'I had let three homes in Utrecht for twenty years. Huurbaken took them all over in one go, and my tenants noticed nothing except a new name on the rent letter.',
    author: 'Marieke de Vries',
    role: 'sold three homes in Utrecht',
    more: [
      { q: 'A clear offer and no surprises at the notary.', a: 'Ahmed Benali, Rotterdam' },
      { q: 'Six weeks from the first call to completion.', a: 'The Jansen family, Zwolle' },
    ],
  },
  faq: {
    h2: 'Frequently asked questions',
    link: 'All questions',
    items: [
      { q: 'Do my tenants have to move?', a: 'No. We take over the tenancy agreement as it is. The rent, the terms and the notice periods stay the same.' },
      { q: 'How do you set the price?', a: 'We look at rental income, the WOZ value, the rent points system and the state of maintenance. Our offer shows exactly how we reach the amount.' },
      { q: 'Am I committed to anything?', a: 'No. Requesting an offer is free of obligation. You only commit when you sign the purchase agreement.' },
      { q: 'Which regions do you buy in?', a: 'All of the Netherlands, with most purchases in the Randstad, Utrecht, Gelderland and North Brabant.' },
    ],
  },
  final: {
    h2: 'Curious what your rented property is worth?',
    p: 'Request a no-obligation offer. You hear from us within one working day.',
    orCall: 'Or call',
  },
};

export const home: Record<Locale, HomeStrings> = { nl, en };

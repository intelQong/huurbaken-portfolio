// Copy for What we buy, About, Contact, Privacy and 404.
import type { Locale } from '../routes';

const nl = {
  buy: {
    title: 'Wat wij kopen',
    description: 'Huurbaken koopt verhuurde eengezinswoningen, appartementen, appartementengebouwen, panden met winkel en hele portefeuilles in heel Nederland.',
    h1: 'Wat wij kopen',
    intro: 'Wij kopen residentieel vastgoed dat geheel of gedeeltelijk verhuurd is. Sociale huur, middenhuur of vrije sector: we kijken naar elk pand afzonderlijk.',
    types: [
      { t: 'Eengezinswoningen', range: 'Vanaf 1 woning', d: 'Rijtjeshuizen, hoekwoningen, twee-onder-een-kap en vrijstaande woningen. Ook als de huurder er al tientallen jaren woont.' },
      { t: 'Appartementen', range: 'Losse appartementen of hele flats', d: 'Appartementen in een VvE, portiekflats en galerijflats. Erfpacht is geen probleem; we rekenen de canon mee in ons bod.' },
      { t: 'Appartementen\u00adgebouwen', range: '5 tot 200 eenheden', d: 'Complete complexen, ook met leegstand, achterstallig onderhoud of een lopende splitsing.' },
      { t: 'Wonen boven winkel', range: 'Gemengd vastgoed', d: 'Panden met een winkel, kantoor of horeca op de begane grond en woningen erboven. We nemen ook de commerciële huurder over.' },
      { t: 'Portefeuilles', range: 'Tot honderden adressen', d: 'Meerdere panden verspreid over het land, in één transactie. Eén bod, één due diligence en één overdracht.' },
    ],
    criteria: {
      h2: 'Waar we op letten',
      items: ['Huurinkomsten en looptijd van de contracten', 'WOZ-waarde en het woningwaarderingsstelsel', 'Energielabel en onderhoudsstaat', 'Ligging en bereikbaarheid'],
    },
    not: { h2: 'Wat we niet kopen', p: 'Leegstaande woningen zonder huurder, recreatiewoningen, bouwkavels en puur commercieel vastgoed. Twijfelt u? Vraag het gewoon.' },
    photoAlt: 'Grachtenpanden aan het water in het centrum van Leiden',
    photoCredit: 'Leiden. Foto: Michielverbeek, CC BY-SA 3.0',
  },
  about: {
    title: 'Over ons',
    description: 'Huurbaken is een Duits-Nederlandse vastgoedbelegger die verhuurde woningen rechtstreeks van eigenaren koopt. Lange termijn, met respect voor huurders.',
    h1: 'Een vast punt voor eigenaren en hun huurders',
    intro: 'Huurbaken is in 2016 opgericht met kapitaal van een Duitse familiestichting uit Düsseldorf, die al drie generaties woningen bezit en verhuurt. Vanuit ons kantoor in Utrecht kopen we verhuurde woningen in heel Nederland, en we houden ze voor de lange termijn.',
    principlesTitle: 'Waar we voor staan',
    principles: [
      { t: 'Huurders blijven', d: 'We kopen om te verhuren, niet om uit te ponden. Bestaande contracten respecteren we volledig.' },
      { t: 'Een eerlijk bod', d: 'Elk bod is onderbouwd met de cijfers die we gebruiken. U ziet precies hoe we tot het bedrag komen.' },
      { t: 'Afspraak is afspraak', d: 'Een bod van ons is geen openingszet. Na akkoord gaat de koop door, zonder heronderhandeling.' },
    ],
    teamTitle: 'Het team',
    team: [
      { n: 'Sanne Verhoeven', r: 'Directeur', i: 'SV' },
      { n: 'Jonas Becker', r: 'Investeringen, Düsseldorf', i: 'JB' },
      { n: 'Fatima El Amrani', r: 'Aankoop Randstad', i: 'FE' },
      { n: 'Pieter de Boer', r: 'Aankoop Oost en Noord', i: 'PB' },
    ],
    photoAlt: 'Een bewoner stapt op haar fiets voor een historische poort in Haarlem',
  },
  contact: {
    title: 'Contact',
    description: 'Neem contact op met Huurbaken in Utrecht. Bel, mail of vraag direct een vrijblijvend bod aan.',
    h1: 'Contact',
    intro: 'Liever eerst even overleggen? Bel of mail ons. Wilt u meteen een bod, dan is het formulier de snelste weg.',
    office: 'Kantoor Utrecht',
    parent: 'Moederbedrijf',
    parentAddr: ['Huurbaken Holding GmbH', 'Königsallee 60', '40212 Düsseldorf, Duitsland'],
    call: 'Bellen',
    mail: 'Mailen',
    form: 'Bod aanvragen',
    formP: 'Twee minuten, vrijblijvend, en binnen één werkdag reactie.',
    kvk: 'KvK 00000000 (testgegevens)',
    mapAlt: 'Kaartje met de ligging van het kantoor aan de Oudegracht in Utrecht',
  },
  privacy: {
    title: 'Privacy',
    description: 'Hoe Huurbaken omgaat met de gegevens die u via het aanvraagformulier invult.',
    h1: 'Privacy\u00adverklaring',
    updated: 'Laatst bijgewerkt: 6 december 2026',
    sections: [
      { h: 'Wie zijn wij', p: 'Huurbaken B.V., Oudegracht 120, 3511 AW Utrecht, is verantwoordelijk voor de verwerking van uw persoonsgegevens. Huurbaken is een fictief bedrijf; dit is een voorbeeldverklaring voor een ontwerpopdracht.' },
      { h: 'Welke gegevens', p: 'Via het aanvraagformulier: postcode, huisnummer, type pand, aantal eenheden, verhuurstatus, eventueel een waardeklasse, uw naam, e-mailadres, telefoonnummer, uw rol, het gewenste belmoment en een optioneel bericht. Daarnaast het tijdstip van uw toestemming, de taal van het formulier en het type browser. Wij slaan uw IP-adres niet op.' },
      { h: 'Waarom', p: 'Uitsluitend om contact met u op te nemen over uw aanvraag en u een bod te kunnen doen. De grondslag is uw toestemming, die u op elk moment kunt intrekken.' },
      { h: 'Hoe lang', p: 'Komt het niet tot een transactie, dan verwijderen wij uw gegevens uiterlijk twaalf maanden na uw aanvraag. Bij een aankoop bewaren we wat de wet voorschrijft, zoals de fiscale bewaarplicht van zeven jaar.' },
      { h: 'Waar', p: 'De gegevens staan in een database van Cloudflare in de Europese Unie (West-Europa). Spambescherming gebeurt met Cloudflare Turnstile, zonder trackingcookies. Wij verkopen of delen uw gegevens niet met derden voor marketing.' },
      { h: 'Uw rechten', p: 'U kunt uw gegevens inzien, laten corrigeren of laten verwijderen, en bezwaar maken. Mail naar privacy@huurbaken.example. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.' },
      { h: 'Cookies', p: 'Deze website plaatst alleen een functioneel cookie dat uw taalkeuze onthoudt. Er zijn geen analytische of advertentiecookies.' },
    ],
  },
  notFound: { title: 'Pagina niet gevonden', h1: 'Deze pagina bestaat niet', p: 'Misschien is de link verouderd of zit er een typfout in.', home: 'Naar de homepage' },
};

export type InfoStrings = typeof nl;

const en: InfoStrings = {
  buy: {
    title: 'What we buy',
    description: 'Huurbaken buys rented family homes, apartments, apartment buildings, homes above shops and whole portfolios across the Netherlands.',
    h1: 'What we buy',
    intro: 'We buy residential property that is fully or partly rented. Social, mid-rent or free sector: we look at every property on its own merits.',
    types: [
      { t: 'Family homes', range: 'From 1 home', d: 'Terraced, corner, semi-detached and detached houses. Even when the tenant has lived there for decades.' },
      { t: 'Apartments', range: 'Single units or whole blocks', d: 'Apartments in an owners’ association, walk-up and gallery blocks. Leasehold is no problem; we factor the ground rent into our offer.' },
      { t: 'Apartment buildings', range: '5 to 200 units', d: 'Complete complexes, including ones with vacancies, overdue maintenance or a split in progress.' },
      { t: 'Homes above shops', range: 'Mixed-use', d: 'Buildings with a shop, office or restaurant on the ground floor and homes above. We take over the commercial tenant too.' },
      { t: 'Portfolios', range: 'Up to hundreds of addresses', d: 'Several properties across the country in one transaction. One offer, one due diligence and one transfer.' },
    ],
    criteria: {
      h2: 'What we look at',
      items: ['Rental income and remaining contract terms', 'WOZ value and the rent points system', 'Energy label and state of maintenance', 'Location and accessibility'],
    },
    not: { h2: 'What we don’t buy', p: 'Vacant homes without a tenant, holiday homes, building plots and purely commercial property. Not sure? Just ask.' },
    photoAlt: 'Canal houses along the water in the centre of Leiden',
    photoCredit: 'Leiden. Photo: Michielverbeek, CC BY-SA 3.0',
  },
  about: {
    title: 'About',
    description: 'Huurbaken is a German-Dutch property investor that buys rented homes directly from their owners. Long term, with respect for tenants.',
    h1: 'A fixed point for owners and their tenants',
    intro: 'Huurbaken was founded in 2016 with capital from a German family foundation in Düsseldorf that has owned and let homes for three generations. From our office in Utrecht we buy rented homes across the Netherlands, and we hold them for the long term.',
    principlesTitle: 'What we stand for',
    principles: [
      { t: 'Tenants stay', d: 'We buy to let, not to sell off unit by unit. We fully respect existing contracts.' },
      { t: 'A fair offer', d: 'Every offer comes with the figures we used. You see exactly how we reach the amount.' },
      { t: 'Our word holds', d: 'Our offer is not an opening bid. Once agreed, the sale goes ahead without renegotiation.' },
    ],
    teamTitle: 'The team',
    team: [
      { n: 'Sanne Verhoeven', r: 'Managing director', i: 'SV' },
      { n: 'Jonas Becker', r: 'Investments, Düsseldorf', i: 'JB' },
      { n: 'Fatima El Amrani', r: 'Acquisitions, Randstad', i: 'FE' },
      { n: 'Pieter de Boer', r: 'Acquisitions, East and North', i: 'PB' },
    ],
    photoAlt: 'A resident gets on her bicycle in front of a historic gateway in Haarlem',
  },
  contact: {
    title: 'Contact',
    description: 'Get in touch with Huurbaken in Utrecht. Call, email or request a no-obligation offer right away.',
    h1: 'Contact',
    intro: 'Rather talk first? Call or email us. If you want an offer straight away, the form is the fastest route.',
    office: 'Utrecht office',
    parent: 'Parent company',
    parentAddr: ['Huurbaken Holding GmbH', 'Königsallee 60', '40212 Düsseldorf, Germany'],
    call: 'Call',
    mail: 'Email',
    form: 'Request an offer',
    formP: 'Two minutes, no obligation, and a reply within one working day.',
    kvk: 'Chamber of Commerce 00000000 (test data)',
    mapAlt: 'Map showing the office location on the Oudegracht in Utrecht',
  },
  privacy: {
    title: 'Privacy',
    description: 'How Huurbaken handles the details you enter in the request form.',
    h1: 'Privacy notice',
    updated: 'Last updated: 6 December 2026',
    sections: [
      { h: 'Who we are', p: 'Huurbaken B.V., Oudegracht 120, 3511 AW Utrecht, is responsible for processing your personal data. Huurbaken is a fictional company; this is a sample notice for a design challenge.' },
      { h: 'What we collect', p: 'Through the request form: postcode, house number, property type, number of units, rental status, optionally a value range, your name, email address, phone number, your role, your preferred call time and an optional message. We also store the time of your consent, the language of the form and the browser type. We do not store your IP address.' },
      { h: 'Why', p: 'Only to contact you about your request and to make you an offer. The legal basis is your consent, which you can withdraw at any time.' },
      { h: 'How long', p: 'If no transaction follows, we delete your details no later than twelve months after your request. After a purchase we keep what the law requires, such as the seven-year tax retention period.' },
      { h: 'Where', p: 'Your details are stored in a Cloudflare database in the European Union (Western Europe). Spam protection uses Cloudflare Turnstile, without tracking cookies. We never sell or share your details with third parties for marketing.' },
      { h: 'Your rights', p: 'You can access, correct or delete your details, and object to processing. Email privacy@huurbaken.example. You can also complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).' },
      { h: 'Cookies', p: 'This website only sets one functional cookie that remembers your language choice. There are no analytics or advertising cookies.' },
    ],
  },
  notFound: { title: 'Page not found', h1: 'This page doesn’t exist', p: 'The link may be out of date or contain a typo.', home: 'Go to the homepage' },
};

export const info: Record<Locale, InfoStrings> = { nl, en };

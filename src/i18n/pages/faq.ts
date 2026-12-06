import type { Locale } from '../routes';

type QA = { q: string; a: string };
type Group = { h: string; items: QA[] };

const nl = {
  title: 'Veelgestelde vragen',
  description: 'Antwoorden op de meestgestelde vragen over het verkopen van een verhuurde woning aan Huurbaken: huurders, prijs, kosten en het proces.',
  h1: 'Veelgestelde vragen',
  intro: 'Staat uw vraag er niet bij? Bel ons gerust, of stel hem in het opmerkingenveld van het formulier.',
  groups: [
    {
      h: 'Over uw huurders',
      items: [
        { q: 'Moeten mijn huurders verhuizen?', a: 'Nee. Koop breekt geen huur: het huurcontract gaat bij de verkoop automatisch over op ons, met dezelfde huur en voorwaarden. Wij kopen om te verhuren.' },
        { q: 'Moet ik mijn huurders vooraf inlichten?', a: 'Dat hoeft niet voor een bod. Na het tekenen van de koopovereenkomst sturen we samen met u een duidelijke brief, zodat ze weten wat er (niet) verandert.' },
        { q: 'Wat als er een huurachterstand of een geschil is?', a: 'Dat sluit een koop niet uit. Vertel het ons vooraf, dan nemen we het mee in ons bod en regelen we de afwikkeling.' },
      ],
    },
    {
      h: 'Over de prijs',
      items: [
        { q: 'Hoe bepalen jullie de prijs?', a: 'We kijken naar de huurinkomsten, de WOZ-waarde, het woningwaarderingsstelsel, het energielabel en de staat van onderhoud. In het bod laten we zien hoe we tot het bedrag komen.' },
        { q: 'Krijg ik minder dan op de vrije markt?', a: 'Een verhuurde woning brengt doorgaans minder op dan een lege woning, omdat de koper de huurder overneemt. Daar staat tegenover dat u geen leegstand, bezichtigingen of makelaarskosten heeft, en snel zekerheid krijgt.' },
        { q: 'Is het bod onderhandelbaar?', a: 'U mag altijd vragen stellen of aanvullende informatie geven die de waarde beïnvloedt. Ons bod is wel scherp vanaf het begin; we doen geen laag openingsbod.' },
      ],
    },
    {
      h: 'Over kosten en zekerheid',
      items: [
        { q: 'Wat kost het mij?', a: 'Niets. Geen makelaarscourtage, geen taxatiekosten. De notariskosten voor de levering betalen wij. Alleen uw eigen adviseur, als u die inschakelt, is voor uw rekening.' },
        { q: 'Kan de koop nog afketsen op financiering?', a: 'Nee. Wij kopen met eigen vermogen van onze aandeelhouder en nemen geen financieringsvoorbehoud op.' },
        { q: 'Zit ik ergens aan vast als ik een bod aanvraag?', a: 'Nee. Pas als u de koopovereenkomst tekent, gaat u een verplichting aan.' },
      ],
    },
    {
      h: 'Over het proces',
      items: [
        { q: 'Hoe snel kan het?', a: 'Binnen vijf werkdagen na het eerste gesprek heeft u een schriftelijk bod. De overdracht kan daarna binnen drie weken, maar ook later als u dat wilt.' },
        { q: 'Komen jullie het pand bekijken?', a: 'Meestal niet. Alleen bij grotere gebouwen of twijfel over het onderhoud plannen we één kort bezoek, in overleg met u en de huurder.' },
        { q: 'In welke regio’s kopen jullie?', a: 'In heel Nederland, met de meeste aankopen in de Randstad, Utrecht, Gelderland en Noord-Brabant.' },
      ],
    },
  ] as Group[],
};

export type FaqStrings = typeof nl;

const en: FaqStrings = {
  title: 'Frequently asked questions',
  description: 'Answers to the most common questions about selling a rented home to Huurbaken: tenants, price, costs and the process.',
  h1: 'Frequently asked questions',
  intro: 'Can’t find your question? Give us a call, or ask it in the message field of the form.',
  groups: [
    {
      h: 'About your tenants',
      items: [
        { q: 'Do my tenants have to move?', a: 'No. Under Dutch law, a sale does not end a lease: the tenancy transfers to us automatically, with the same rent and terms. We buy to let.' },
        { q: 'Should I tell my tenants beforehand?', a: 'Not for an offer. After signing the purchase agreement we send a clear letter together with you, so they know what does (and doesn’t) change.' },
        { q: 'What about rent arrears or a dispute?', a: 'That doesn’t rule out a sale. Tell us up front and we’ll factor it into our offer and handle the settlement.' },
      ],
    },
    {
      h: 'About the price',
      items: [
        { q: 'How do you set the price?', a: 'We look at rental income, the WOZ value, the rent points system, the energy label and the state of maintenance. The offer shows how we reach the amount.' },
        { q: 'Will I get less than on the open market?', a: 'A rented home usually sells for less than a vacant one, because the buyer takes over the tenant. In return you avoid vacancy, viewings and agent fees, and you get certainty quickly.' },
        { q: 'Is the offer negotiable?', a: 'You can always ask questions or share information that affects the value. Our offer is sharp from the start, though; we don’t make low opening bids.' },
      ],
    },
    {
      h: 'About costs and certainty',
      items: [
        { q: 'What does it cost me?', a: 'Nothing. No agent commission, no valuation fees. We pay the notary costs for the transfer. Only your own adviser, if you hire one, is at your expense.' },
        { q: 'Can the sale fall through on financing?', a: 'No. We buy with our shareholder’s own capital and include no financing condition.' },
        { q: 'Am I committed if I request an offer?', a: 'No. You only commit when you sign the purchase agreement.' },
      ],
    },
    {
      h: 'About the process',
      items: [
        { q: 'How fast can it go?', a: 'You have a written offer within five working days of the first call. Transfer can follow within three weeks, or later if you prefer.' },
        { q: 'Will you come and view the property?', a: 'Usually not. Only for larger buildings or doubts about maintenance do we plan one short visit, arranged with you and the tenant.' },
        { q: 'Which regions do you buy in?', a: 'All of the Netherlands, with most purchases in the Randstad, Utrecht, Gelderland and North Brabant.' },
      ],
    },
  ],
};

export const faq: Record<Locale, FaqStrings> = { nl, en };

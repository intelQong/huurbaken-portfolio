import type { Locale } from '../routes';

const nl = {
  title: 'Hoe het werkt',
  description: 'Van eerste contact tot de notaris in vijf stappen. Zo verkoopt u uw verhuurde woning aan Huurbaken, zonder bezichtigingen of makelaarskosten.',
  h1: 'Van eerste gesprek tot de notaris, in vijf stappen',
  intro: 'De meeste verkopen zijn binnen zes tot tien weken rond. U bepaalt het tempo; wij zorgen dat niemand voor verrassingen komt te staan, ook uw huurders niet.',
  steps: [
    { t: 'Aanvraag', time: 'Dag 1', d: 'U laat via het formulier uw gegevens achter: adres, type pand en hoe wij u kunnen bereiken. Binnen één werkdag belt een vaste aankoper u terug.' },
    { t: 'Kennismaking', time: 'Dag 1 tot 3', d: 'In een gesprek van ongeveer twintig minuten bespreken we het pand, de huurders en uw wensen. We vragen de huurcontracten, de huuropbrengst en recente onderhoudsgegevens op.' },
    { t: 'Analyse en bod', time: 'Binnen 5 werkdagen', d: 'We beoordelen huur, WOZ-waarde, puntentelling en onderhoudsstaat. Een bezichtiging is meestal niet nodig. U ontvangt een schriftelijk bod met een heldere onderbouwing en zonder financieringsvoorbehoud.' },
    { t: 'Koopovereenkomst', time: 'Week 2 tot 4', d: 'Akkoord? Dan stellen we de koopovereenkomst op bij een notaris naar keuze. We informeren samen met u de huurders met een duidelijke brief: voor hen verandert er niets.' },
    { t: 'Overdracht', time: 'Op uw datum', d: 'Bij de notaris tekent u de akte en ontvangt u de koopsom. Wij betalen de notariskosten en nemen vanaf dat moment het verhuurbeheer over.' },
  ],
  forTenants: {
    h2: 'Wat betekent het voor uw huurders?',
    items: [
      'Hun huurcontract loopt ongewijzigd door. Koop breekt geen huur.',
      'De huurprijs blijft gelijk; jaarlijkse indexatie gaat volgens het contract.',
      'Ze krijgen één vast aanspreekpunt voor reparaties en vragen.',
      'Niemand hoeft thuis te zijn voor bezichtigingen of fotografen.',
    ],
  },
  cta: { h2: 'Klaar voor de eerste stap?', p: 'Het formulier kost twee minuten en is geheel vrijblijvend.' },
};
export type HowStrings = typeof nl;
const en: HowStrings = {
  title: 'How it works',
  description: 'From first contact to the notary in five steps. How to sell your rented home to Huurbaken, without viewings or agent fees.',
  h1: 'From first call to the notary, in five steps',
  intro: 'Most sales complete within six to ten weeks. You set the pace; we make sure nobody is caught by surprise, your tenants included.',
  steps: [
    { t: 'Request', time: 'Day 1', d: 'You leave your details through the form: address, property type and how we can reach you. A dedicated acquisition manager calls you back within one working day.' },
    { t: 'Introduction', time: 'Days 1 to 3', d: 'In a call of about twenty minutes we talk about the property, the tenants and your wishes. We ask for the tenancy agreements, rental income and recent maintenance details.' },
    { t: 'Analysis and offer', time: 'Within 5 working days', d: 'We assess rent, WOZ value, rent points and maintenance. A viewing is usually not needed. You receive a written offer with a clear rationale and no financing condition.' },
    { t: 'Purchase agreement', time: 'Weeks 2 to 4', d: 'Agreed? We draw up the purchase agreement at a notary of your choice. Together we inform the tenants with a clear letter: nothing changes for them.' },
    { t: 'Transfer', time: 'On your date', d: 'At the notary you sign the deed and receive the purchase price. We pay the notary costs and take over property management from that moment.' },
  ],
  forTenants: {
    h2: 'What does it mean for your tenants?',
    items: [
      'Their tenancy continues unchanged. Under Dutch law, a sale does not end a lease.',
      'The rent stays the same; annual indexation follows the contract.',
      'They get one fixed point of contact for repairs and questions.',
      'Nobody has to be home for viewings or photographers.',
    ],
  },
  cta: { h2: 'Ready for the first step?', p: 'The form takes two minutes and there is no obligation.' },
};
export const how: Record<Locale, HowStrings> = { nl, en };

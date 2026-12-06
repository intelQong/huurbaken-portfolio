import type { Locale } from '../routes';

const nl = {
  title: 'Bedankt voor uw aanvraag',
  description: 'Uw aanvraag is ontvangen. Wij nemen binnen één werkdag contact met u op.',
  h1: 'Bedankt. We hebben uw aanvraag ontvangen.',
  intro: 'Een van onze aankopers neemt binnen één werkdag persoonlijk contact met u op, op het moment dat u aangaf.',
  refLabel: 'Uw referentienummer',
  refHint: 'Noem dit nummer als u contact met ons opneemt.',
  nextTitle: 'Wat gebeurt er nu?',
  next: [
    { t: 'Kennismaking', d: 'We bellen u om uw pand, de huurders en uw wensen te bespreken. Ongeveer twintig minuten.' },
    { t: 'Analyse', d: 'We bekijken huurcontracten, WOZ-waarde en onderhoudsstaat. Een bezichtiging is meestal niet nodig.' },
    { t: 'Ons bod', d: 'Binnen vijf werkdagen ontvangt u een schriftelijk, onderbouwd bod. Geheel vrijblijvend.' },
  ],
  home: 'Terug naar de homepage',
  how: 'Lees hoe het werkt',
};
export type ThanksStrings = typeof nl;
const en: ThanksStrings = {
  title: 'Thank you for your request',
  description: 'Your request has been received. We will contact you within one working day.',
  h1: 'Thank you. We’ve received your request.',
  intro: 'One of our acquisition managers will contact you personally within one working day, at the time you chose.',
  refLabel: 'Your reference number',
  refHint: 'Mention this number when you get in touch.',
  nextTitle: 'What happens next?',
  next: [
    { t: 'Introduction', d: 'We call you to talk about your property, the tenants and your wishes. About twenty minutes.' },
    { t: 'Analysis', d: 'We review tenancy agreements, the WOZ value and maintenance. A viewing is usually not needed.' },
    { t: 'Our offer', d: 'Within five working days you receive a written, reasoned offer. No obligation at all.' },
  ],
  home: 'Back to the homepage',
  how: 'Read how it works',
};
export const thanks: Record<Locale, ThanksStrings> = { nl, en };

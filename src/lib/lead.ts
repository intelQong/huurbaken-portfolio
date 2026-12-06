import type { Locale } from '../i18n/routes';

export const PROPERTY_TYPES = ['house', 'apartment', 'building', 'portfolio', 'mixed', 'other'] as const;
export const RENTAL = ['full', 'partial'] as const;
export const ROLES = ['owner', 'co-owner', 'representative'] as const;
export const MOMENTS = ['morning', 'afternoon', 'evening'] as const;
export const VALUE_RANGES = ['lt250', '250-500', '500-1000', '1000-5000', 'gt5000'] as const;

export type Lead = {
  postcode: string;
  house_number: string;
  property_type: (typeof PROPERTY_TYPES)[number];
  units: number;
  rental_status: (typeof RENTAL)[number];
  value_range: (typeof VALUE_RANGES)[number] | null;
  name: string;
  email: string;
  phone: string;
  role: (typeof ROLES)[number];
  contact_moment: (typeof MOMENTS)[number];
  message: string | null;
};

export type LeadErrors = Partial<Record<keyof Lead | 'consent', string>>;
export type LeadResult = { ok: true; data: Lead } | { ok: false; errors: LeadErrors };

export const LEAD_MESSAGES: Record<Locale, Record<keyof LeadErrors, string>> = {
  nl: {
    postcode: 'Vul een geldige Nederlandse postcode in, bijvoorbeeld 3511 AW.',
    house_number: 'Vul een huisnummer in, eventueel met toevoeging.',
    property_type: 'Kies het type vastgoed.',
    units: 'Vul een aantal tussen 1 en 10.000 in.',
    rental_status: 'Geef aan of het pand geheel of gedeeltelijk verhuurd is.',
    value_range: 'Kies een geldige waardeklasse.',
    name: 'Vul uw naam in.',
    email: 'Vul een geldig e-mailadres in.',
    phone: 'Vul een geldig telefoonnummer in.',
    role: 'Kies uw rol.',
    contact_moment: 'Kies wanneer wij u het beste kunnen bellen.',
    message: 'Uw bericht mag maximaal 2.000 tekens zijn.',
    consent: 'Geef toestemming zodat wij contact met u mogen opnemen.',
  },
  en: {
    postcode: 'Enter a valid Dutch postcode, for example 3511 AW.',
    house_number: 'Enter a house number, with an addition if there is one.',
    property_type: 'Choose the property type.',
    units: 'Enter a number between 1 and 10,000.',
    rental_status: 'Tell us whether the property is fully or partly rented.',
    value_range: 'Choose a valid value range.',
    name: 'Enter your name.',
    email: 'Enter a valid email address.',
    phone: 'Enter a valid phone number.',
    role: 'Choose your role.',
    contact_moment: 'Choose when we can best call you.',
    message: 'Your message can be at most 2,000 characters.',
    consent: 'Please give consent so we may contact you.',
  },
};

const oneOf = <T extends readonly string[]>(list: T, v: string): v is T[number] => (list as readonly string[]).includes(v);

export function validateLead(input: Record<string, string | undefined>, locale: Locale): LeadResult {
  const get = (k: string) => (input[k] ?? '').trim();
  const errors: LeadErrors = {};
  const m = LEAD_MESSAGES[locale];

  const pc = get('postcode').replace(/\s+/g, '').toUpperCase();
  if (!/^[1-9]\d{3}[A-Z]{2}$/.test(pc)) errors.postcode = m.postcode;

  const house_number = get('house_number');
  if (!/^\d{1,5}\s?[a-zA-Z0-9-]{0,6}$/.test(house_number)) errors.house_number = m.house_number;

  const property_type = get('property_type');
  if (!oneOf(PROPERTY_TYPES, property_type)) errors.property_type = m.property_type;

  const unitsRaw = get('units');
  const units = Number(unitsRaw);
  if (!/^\d+$/.test(unitsRaw) || units < 1 || units > 10000) errors.units = m.units;

  const rental_status = get('rental_status');
  if (!oneOf(RENTAL, rental_status)) errors.rental_status = m.rental_status;

  const vr = get('value_range');
  if (vr && !oneOf(VALUE_RANGES, vr)) errors.value_range = m.value_range;

  const name = get('name');
  if (name.length < 2 || name.length > 100) errors.name = m.name;

  const email = get('email');
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = m.email;

  const phone = get('phone');
  if (!/^\+?[\d\s()-]{8,20}$/.test(phone) || (phone.match(/\d/g) ?? []).length < 8) errors.phone = m.phone;

  const role = get('role');
  if (!oneOf(ROLES, role)) errors.role = m.role;

  const contact_moment = get('contact_moment');
  if (!oneOf(MOMENTS, contact_moment)) errors.contact_moment = m.contact_moment;

  const message = get('message');
  if (message.length > 2000) errors.message = m.message;

  if (!get('consent')) errors.consent = m.consent;

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      postcode: `${pc.slice(0, 4)} ${pc.slice(4)}`,
      house_number,
      property_type: property_type as Lead['property_type'],
      units,
      rental_status: rental_status as Lead['rental_status'],
      value_range: (vr || null) as Lead['value_range'],
      name,
      email,
      phone,
      role: role as Lead['role'],
      contact_moment: contact_moment as Lead['contact_moment'],
      message: message || null,
    },
  };
}

const REF_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function makeRef(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  return 'HB-' + Array.from(bytes, (b) => REF_CHARS[b % REF_CHARS.length]).join('');
}

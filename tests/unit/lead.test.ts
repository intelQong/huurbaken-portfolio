import { describe, expect, it } from 'vitest';
import { makeRef, validateLead } from '../../src/lib/lead';

const good = {
  postcode: ' 1234ab ', house_number: '12a', property_type: 'house', units: '1', rental_status: 'full',
  name: 'Jan Jansen', email: 'jan@example.nl', phone: '+31 6 12345678', role: 'owner', contact_moment: 'morning', consent: 'on',
};

describe('validateLead', () => {
  it('accepts a valid lead and normalizes it', () => {
    expect(validateLead(good, 'nl')).toMatchObject({
      ok: true,
      data: { postcode: '1234 AB', house_number: '12a', units: 1, message: null, value_range: null, name: 'Jan Jansen' },
    });
  });

  it('accepts loosely typed Dutch postcodes', () => {
    for (const p of ['1234AB', '1234 ab', '1234  Ab']) expect(validateLead({ ...good, postcode: p }, 'nl').ok).toBe(true);
  });

  it('rejects invalid postcodes', () => {
    for (const p of ['0123 AB', '12345', 'B-1000', '', '1234 SA1']) {
      expect(validateLead({ ...good, postcode: p }, 'nl')).toMatchObject({ ok: false, errors: { postcode: expect.any(String) } });
    }
  });

  it('returns errors in the requested language', () => {
    expect(validateLead({ ...good, email: 'nope' }, 'en')).toMatchObject({ ok: false, errors: { email: expect.stringMatching(/email/i) } });
    expect(validateLead({ ...good, email: 'nope' }, 'nl')).toMatchObject({ ok: false, errors: { email: expect.stringMatching(/e-mail/i) } });
  });

  it('requires consent', () => {
    expect(validateLead({ ...good, consent: undefined }, 'nl')).toMatchObject({ ok: false, errors: { consent: expect.any(String) } });
  });

  it('rejects values outside the allowed options', () => {
    expect(validateLead({ ...good, property_type: 'castle' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, rental_status: 'empty' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, role: 'tenant' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, contact_moment: 'night' }, 'nl').ok).toBe(false);
  });

  it('bounds units, message, phone, name and house number', () => {
    expect(validateLead({ ...good, units: '0' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, units: '10001' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, units: '2.5' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, message: 'x'.repeat(2001) }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, phone: 'abc' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, name: 'J' }, 'nl').ok).toBe(false);
    expect(validateLead({ ...good, house_number: '' }, 'nl').ok).toBe(false);
  });

  it('keeps an optional message and value range', () => {
    const r = validateLead({ ...good, message: '  Graag snel  ', value_range: '250-500' }, 'nl');
    expect(r).toMatchObject({ ok: true, data: { message: 'Graag snel', value_range: '250-500' } });
  });

  it('reports several errors at once', () => {
    const r = validateLead({}, 'en');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(expect.arrayContaining(['postcode', 'house_number', 'name', 'email', 'phone', 'consent']));
  });
});

describe('makeRef', () => {
  it('makes readable references', () => {
    for (let i = 0; i < 50; i++) expect(makeRef()).toMatch(/^HB-[2-9A-HJ-NP-Z]{5}$/);
  });
});

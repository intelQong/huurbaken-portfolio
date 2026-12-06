import { makeRef, validateLead, type Lead } from '../../src/lib/lead';
import { path, type Locale } from '../../src/i18n/routes';
import { checkStamp } from '../_lib/formstamp';

interface Env { DB: D1Database; TURNSTILE_SECRET: string }

const FORM_ERROR: Record<Locale, { turnstile: string; server: string }> = {
  nl: {
    turnstile: 'De beveiligingscontrole is mislukt. Probeer het opnieuw.',
    server: 'Er ging iets mis bij het versturen. Uw gegevens staan nog in het formulier; probeer het zo opnieuw.',
  },
  en: {
    turnstile: 'The security check failed. Please try again.',
    server: 'Something went wrong while sending. Your details are still in the form; please try again shortly.',
  },
};

// Property fields echoed back to the form after a no-JS failure. Contact details (name, email,
// phone, message) are personal data and never go into a URL, where they would end up in
// browser history and server logs; the browser's back button and autofill restore them.
const ECHO = ['postcode', 'house_number', 'property_type', 'units', 'rental_status', 'value_range'];

async function verifyTurnstile(secret: string, token: string, ip: string | null): Promise<boolean> {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

async function insertLead(db: D1Database, lead: Lead, locale: Locale, ua: string | null, verified: boolean): Promise<string> {
  for (let attempt = 0; ; attempt++) {
    const ref = makeRef();
    try {
      await db
        .prepare(
          `INSERT INTO leads (ref, locale, postcode, house_number, property_type, units, rental_status, value_range,
            name, email, phone, role, contact_moment, message, consent_at, user_agent, verified)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17)`,
        )
        .bind(ref, locale, lead.postcode, lead.house_number, lead.property_type, lead.units, lead.rental_status, lead.value_range,
          lead.name, lead.email, lead.phone, lead.role, lead.contact_moment, lead.message, new Date().toISOString(), ua?.slice(0, 300) ?? null, verified ? 1 : 0)
        .run();
      return ref;
    } catch (e) {
      if (attempt === 0 && String(e).includes('UNIQUE')) continue;
      throw e;
    }
  }
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, errors: { form: 'Bad request' } }, { status: 400 });
  }
  const input: Record<string, string> = {};
  for (const [k, v] of form) if (typeof v === 'string') input[k] = v;
  const locale: Locale = input.locale === 'en' ? 'en' : 'nl';
  const origin = new URL(request.url).origin;

  const back = (extra: Record<string, string>) => {
    const q = new URLSearchParams({ error: '1', ...extra });
    for (const k of ECHO) if (input[k]) q.set(k, input[k].slice(0, 20));
    return Response.redirect(`${origin}${path('sell', locale)}?${q}`, 303);
  };
  const success = (ref: string) =>
    wantsJson ? Response.json({ ok: true, ref }) : Response.redirect(`${origin}${path('thanks', locale)}?ref=${ref}`, 303);

  // Honeypot: bots get a convincing success and nothing is stored.
  if (input.website) return success(makeRef());

  const result = validateLead(input, locale);
  if (!result.ok) {
    return wantsJson
      ? Response.json({ ok: false, errors: result.errors }, { status: 422 })
      : back({ invalid: Object.keys(result.errors).join(',') });
  }

  // Turnstile needs JavaScript. The JS client always sends a token, so a JSON request
  // without one is rejected. The no-JS form has no token; it must instead carry a valid
  // signed form stamp (see formstamp.ts) and is stored as unverified so it can be filtered.
  const token = input['cf-turnstile-response'] ?? '';
  const human = token ? await verifyTurnstile(env.TURNSTILE_SECRET, token, request.headers.get('CF-Connecting-IP')) : false;
  const noJsOk = !token && !wantsJson && (await checkStamp(env.TURNSTILE_SECRET, input.form_ts ?? ''));
  if (!human && !noJsOk) {
    return wantsJson
      ? Response.json({ ok: false, errors: { form: FORM_ERROR[locale].turnstile } }, { status: 403 })
      : back({ reason: 'turnstile' });
  }

  try {
    const ref = await insertLead(env.DB, result.data, locale, request.headers.get('User-Agent'), human);
    return success(ref);
  } catch (e) {
    console.error('lead insert failed', e);
    return wantsJson
      ? Response.json({ ok: false, errors: { form: FORM_ERROR[locale].server } }, { status: 500 })
      : back({ reason: 'server' });
  }
};

// Server-side prefill for the lead form (works without JavaScript).
// Fills fields from the query string (mini-form or a failed no-JS submit) and reveals
// the localized error messages that the static page already contains, hidden.
import { makeStamp } from './formstamp';

const FIELDS = ['postcode', 'house_number', 'property_type', 'units', 'rental_status', 'value_range'];

export async function prefillSellPage(request: Request, assets: Fetcher, secret: string): Promise<Response> {
  const res = await assets.fetch(request);
  const url = new URL(request.url);
  const type = res.headers.get('Content-Type') ?? '';
  if (res.status !== 200 || !type.includes('text/html')) return res;

  const q = url.searchParams;
  const values = new Map(FIELDS.flatMap((k) => (q.get(k) ? [[k, q.get(k)!.slice(0, 20)] as const] : [])));
  const invalid = new Set((q.get('invalid') ?? '').split(',').filter(Boolean));
  const reason = q.get('error') ? (q.get('reason') === 'turnstile' ? 'turnstile' : q.get('reason') === 'server' ? 'server' : 'invalid') : null;

  const stamp = await makeStamp(secret);
  let rw = new HTMLRewriter().on('form[data-lead-form]', {
    element: (el) => { el.append(`<input type="hidden" name="form_ts" value="${stamp}">`, { html: true }); },
  });
  for (const [name, value] of values) {
    rw = rw
      .on(`form[data-lead-form] input[name="${name}"]:not([type=radio])`, { element: (el) => { el.setAttribute('value', value); } })
      .on(`form[data-lead-form] input[type=radio][name="${name}"]`, {
        element: (el) => { if (el.getAttribute('value') === value) el.setAttribute('checked', ''); else el.removeAttribute('checked'); },
      })
      .on(`form[data-lead-form] select[name="${name}"] option`, {
        element: (el) => { if (el.getAttribute('value') === value) el.setAttribute('selected', ''); else el.removeAttribute('selected'); },
      });
  }
  for (const name of invalid) {
    if (!/^[a-z_]+$/.test(name)) continue;
    rw = rw
      .on(`form[data-lead-form] [data-error-for="${name}"]`, { element: (el) => { el.removeAttribute('hidden'); } })
      .on(`form[data-lead-form] [name="${name}"]`, { element: (el) => { el.setAttribute('aria-invalid', 'true'); } });
  }
  if (reason) {
    rw = rw.on('form[data-lead-form] [data-form-banner]', {
      element(el) {
        const text = el.getAttribute(`data-msg-${reason}`);
        if (text) el.setInnerContent(text);
      },
    });
  }
  const out = rw.transform(res);
  const headers = new Headers(out.headers);
  headers.set('Cache-Control', 'private, no-store');
  return new Response(out.body, { status: out.status, headers });
}

// Thank-you page: show the reference from ?ref= (validated), without JavaScript.
export async function injectRef(request: Request, assets: Fetcher): Promise<Response> {
  const res = await assets.fetch(request);
  const ref = new URL(request.url).searchParams.get('ref') ?? '';
  if (res.status !== 200 || !/^HB-[2-9A-HJ-NP-Z]{5}$/.test(ref)) return res;
  const out = new HTMLRewriter()
    .on('[data-ref]', { element: (el) => { el.setInnerContent(ref); } })
    .on('[data-ref-box]', { element: (el) => { el.removeAttribute('hidden'); } })
    .transform(res);
  const headers = new Headers(out.headers);
  headers.set('Cache-Control', 'private, no-store');
  return new Response(out.body, { status: out.status, headers });
}

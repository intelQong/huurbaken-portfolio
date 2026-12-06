// GET / → redirect to /nl/ or /en/ (remembered choice first, then browser language).
export const onRequest: PagesFunction = ({ request }) => {
  const cookie = request.headers.get('Cookie') ?? '';
  const saved = /(?:^|;\s*)hb_lang=(nl|en)\b/.exec(cookie)?.[1];
  const first = (request.headers.get('Accept-Language') ?? '').split(',')[0].trim().toLowerCase();
  const locale = saved ?? (first.startsWith('en') ? 'en' : 'nl');
  return new Response(null, {
    status: 302,
    headers: { Location: `/${locale}/`, 'Cache-Control': 'private, no-store', Vary: 'Cookie, Accept-Language' },
  });
};

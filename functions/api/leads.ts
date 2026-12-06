interface Env { DB: D1Database; ADMIN_TOKEN?: string }

// Constant-time comparison so the token can't be guessed byte by byte.
function same(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const token = env.ADMIN_TOKEN ?? '';
  const auth = request.headers.get('Authorization') ?? '';
  if (token.length < 16 || !same(auth, `Bearer ${token}`)) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } });
  }
  const { results } = await env.DB.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 50').all();
  return Response.json({ ok: true, count: results.length, leads: results }, { headers: { 'Cache-Control': 'no-store' } });
};

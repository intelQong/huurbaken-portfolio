// Signed "form opened at" stamp for the no-JS path, where Turnstile can't run.
// A submission without a Turnstile token must carry a valid stamp that is
// at least MIN_AGE old (humans need time to fill the form) and at most MAX_AGE.
const MIN_AGE = 1500;
const MAX_AGE = 2 * 60 * 60 * 1000;

async function hmac(secret: string, msg: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/[+/=]/g, (c) => ({ '+': '-', '/': '_', '=': '' })[c]!);
}

export async function makeStamp(secret: string, now = Date.now()): Promise<string> {
  return `${now}.${await hmac(secret, `form:${now}`)}`;
}

export async function checkStamp(secret: string, stamp: string, now = Date.now()): Promise<boolean> {
  const [ts, sig] = stamp.split('.');
  const t = Number(ts);
  if (!sig || !Number.isFinite(t)) return false;
  const age = now - t;
  if (age < MIN_AGE || age > MAX_AGE) return false;
  return (await hmac(secret, `form:${t}`)) === sig;
}

import { describe, expect, it } from 'vitest';
import { checkStamp, makeStamp } from '../../functions/_lib/formstamp';

describe('form stamp', () => {
  const secret = 'test-secret';
  const t0 = 1_800_000_000_000;

  it('accepts a stamp between 1.5 seconds and 2 hours old', async () => {
    const s = await makeStamp(secret, t0);
    expect(await checkStamp(secret, s, t0 + 1500)).toBe(true);
    expect(await checkStamp(secret, s, t0 + 2 * 3600_000)).toBe(true);
  });

  it('rejects a stamp that is too fresh or too old', async () => {
    const s = await makeStamp(secret, t0);
    expect(await checkStamp(secret, s, t0 + 1000)).toBe(false);
    expect(await checkStamp(secret, s, t0 + 2 * 3600_000 + 1)).toBe(false);
  });

  it('rejects forged, tampered or empty stamps', async () => {
    const s = await makeStamp(secret, t0);
    const [, sig] = s.split('.');
    expect(await checkStamp(secret, `${t0 - 5000}.${sig}`, t0 + 5000)).toBe(false);
    expect(await checkStamp('other-secret', s, t0 + 5000)).toBe(false);
    expect(await checkStamp(secret, '', t0)).toBe(false);
    expect(await checkStamp(secret, 'abc', t0)).toBe(false);
  });
});

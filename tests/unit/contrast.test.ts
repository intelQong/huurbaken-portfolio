import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles/global.css', 'utf8');
const token = (name: string) => {
  const m = new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, 'i').exec(css);
  if (!m) throw new Error(`token ${name} missing`);
  return m[1];
};
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (fg: string, bg: string, a: number) =>
  '#' + rgb(fg).map((c, i) => Math.round(c * a + rgb(bg)[i] * (1 - a)).toString(16).padStart(2, '0')).join('');
const lum = (hex: string) => {
  const [r, g, b] = rgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

describe('brand colour contrast (WCAG AA)', () => {
  const papier = token('papier'), polder = token('polder'), inkt = token('inkt'), mist = token('mist');
  const zand = token('zand'), zand50 = token('zand-50'), baksteen = token('baksteen'), baksteen600 = token('baksteen-600');
  const polder900 = token('polder-900');
  const lantaarn = token('lantaarn');

  it.each([
    ['inkt on papier', inkt, papier],
    ['mist on papier', mist, papier],
    ['mist on zand-50', mist, zand50],
    ['inkt on zand', inkt, zand],
    ['papier on polder', papier, polder],
    ['papier on polder (primary button)', papier, polder],
    ['inkt on lantaarn (button on dark)', inkt, lantaarn],
    ['lantaarn button on polder (shape vs surface, ≥3 enough but held to 4.5)', lantaarn, polder],
    ['polder on white (form card)', polder, '#ffffff'],
    ['papier 75% on polder', mix(papier, polder, 0.75), polder],
    ['papier 60% on polder-900 (footer small print)', mix(papier, polder900, 0.6), polder900],
  ])('%s ≥ 4.5', (_, fg, bg) => {
    expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it('baksteen on papier works for large text and UI (≥ 3)', () => {
    expect(ratio(baksteen, papier)).toBeGreaterThanOrEqual(3);
  });
});

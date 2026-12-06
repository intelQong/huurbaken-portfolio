// Generates the Huurbaken logo files, favicons and app icons.
// Run: node scripts/build-brand.mjs   (outputs to public/ and public/brand/)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';

const META = '<metadata>Huurbaken logo and brand identity © 2026 intelQong (github.com/intelQong). All rights reserved. hb-88fbf6888a-intelqong</metadata>';
const C = { polder: '#1F3D36', baksteen: '#C2562F', beaconLight: '#E0703F', papier: '#F3F4EF' };

// The mark on a 32-unit grid: two gabled canal houses joined into an H, with a Dutch
// sea beacon (baken) rising between them: a mast with a lit diamond topmark.
const HOUSES = 'M4 30 V13 L7.5 9.5 L11 13 V19 H21 V13 L24.5 9.5 L28 13 V30 H21 V23.5 H11 V30 Z';
const DIAMOND = 'M16 1 L19.4 4.4 L16 7.8 L12.6 4.4 Z';
const mark = (body, beacon, tx = 0, ty = 0, s = 1) =>
  `<g transform="translate(${tx} ${ty}) scale(${s})"><path fill="${body}" d="${HOUSES}"/><rect x="14.8" y="8" width="2.4" height="11.5" fill="${body}"/><path fill="${beacon}" d="${DIAMOND}"/></g>`;

// Wordmark as outlines (no font dependency).
const font = opentype.parse(readFileSync('node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff').buffer);
const SIZE = 100;
const word = font.getPath('Huurbaken', 0, 0, SIZE, { kerning: true, letterSpacing: -0.015 });
const bb = word.getBoundingBox();
const wordW = bb.x2 - bb.x1;
const capH = (font.tables.os2.sCapHeight / font.unitsPerEm) * SIZE;
const wordPath = (fill, dx, dy) => {
  const p = font.getPath('Huurbaken', dx - bb.x1, dy, SIZE, { kerning: true, letterSpacing: -0.015 });
  // Format the commands ourselves: opentype.js's toSVG() rounding prints NaN for numbers
  // that stringify in exponential notation (e.g. 1e-14).
  const n = (v) => (Math.abs(v) < 1e-6 ? 0 : v).toFixed(2);
  const d = p.commands
    .map((c) =>
      c.type === 'M' || c.type === 'L' ? `${c.type}${n(c.x)} ${n(c.y)}`
      : c.type === 'Q' ? `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`
      : c.type === 'C' ? `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`
      : 'Z')
    .join('');
  return `<path fill="${fill}" d="${d}"/>`;
};

// Horizontal lockup: mark height ≈ 1.45 × cap height, baseline-aligned with the mark's base.
function horizontal(body, beacon) {
  const markScale = (capH * 1.45) / 25; // mark spans y=1..30, baseline at the house bottom
  const markW = 32 * markScale;
  const gap = capH * 0.32;
  const baseline = 30 * markScale;
  const w = markW + gap + wordW;
  const h = Math.max(32 * markScale, baseline + bb.y2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="Huurbaken"><title>Huurbaken</title>${META}${mark(body, beacon, 0, 0, markScale)}${wordPath(body, markW + gap, baseline)}</svg>\n`;
}

function stacked(body, beacon) {
  const markScale = (capH * 2.4) / 25;
  const markW = 32 * markScale;
  const gap = capH * 0.55;
  const w = Math.max(markW, wordW) + 4; // side margin: opentype.js prints NaN for coordinates at ~0
  const markX = (w - markW) / 2;
  const baseline = 30 * markScale + gap + capH;
  const h = baseline + bb.y2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="Huurbaken"><title>Huurbaken</title>${META}${mark(body, beacon, markX, 0, markScale)}${wordPath(body, (w - wordW) / 2, baseline)}</svg>\n`;
}

const markSvg = (body, beacon) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="Huurbaken"><title>Huurbaken</title>${META}${mark(body, beacon)}</svg>\n`;

// App icon / favicon: papier mark on a polder rounded square (readable on light and dark tabs).
const iconSvg = (radius = 7) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${META}<rect width="32" height="32" rx="${radius}" fill="${C.polder}"/>${mark(C.papier, C.beaconLight, 3.2, 3.4, 0.8)}</svg>\n`;

mkdirSync('public/brand', { recursive: true });
const files = {
  'public/brand/huurbaken-logo.svg': horizontal(C.polder, C.baksteen),
  'public/brand/huurbaken-logo-light.svg': horizontal(C.papier, C.beaconLight),
  'public/brand/huurbaken-logo-stacked.svg': stacked(C.polder, C.baksteen),
  'public/brand/huurbaken-mark.svg': markSvg(C.polder, C.baksteen),
  'public/brand/huurbaken-mark-light.svg': markSvg(C.papier, C.beaconLight),
  'public/brand/huurbaken-icon.svg': iconSvg(),
  'public/favicon.svg': iconSvg(),
};
for (const [f, s] of Object.entries(files)) writeFileSync(f, s);

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / 32) * 2 }).resize(size, size).withMetadata({ exif: { IFD0: { Copyright: '© 2026 intelQong. All rights reserved.', Artist: 'intelQong' } } }).png().toBuffer();
// Full-bleed square for Apple (iOS rounds corners itself) and maskable icons.
const square = iconSvg(0);
writeFileSync('public/apple-touch-icon.png', await png(square, 180));
writeFileSync('public/icon-192.png', await png(iconSvg(), 192));
writeFileSync('public/icon-512.png', await png(iconSvg(), 512));
writeFileSync('public/icon-maskable-512.png', await png(square, 512));
writeFileSync('public/brand/huurbaken-icon-1024.png', await png(iconSvg(), 1024));

// favicon.ico with embedded 16, 32 and 48 px PNGs.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => png(iconSvg(s <= 16 ? 5 : 7), s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...pngs]));

writeFileSync(
  'public/site.webmanifest',
  JSON.stringify(
    {
      name: 'Huurbaken',
      short_name: 'Huurbaken',
      start_url: '/',
      display: 'standalone',
      theme_color: C.polder,
      background_color: C.papier,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ) + '\n',
);
console.log('brand assets written:', Object.keys(files).length + 6, 'files');

// Open Graph images (1200×630), one per language, headline as outlines.
const body = opentype.parse(readFileSync('node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff').buffer);
const textPath = (txt, x, y, size, fill) => {
  const p = body.getPath(txt, x, y, size, { kerning: true });
  const n = (v) => (Math.abs(v) < 1e-6 ? 0 : v).toFixed(1);
  const d = p.commands.map((c) => c.type === 'M' || c.type === 'L' ? `${c.type}${n(c.x)} ${n(c.y)}` : c.type === 'Q' ? `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}` : c.type === 'C' ? `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}` : 'Z').join('');
  return `<path fill="${fill}" d="${d}"/>`;
};
mkdirSync('public/og', { recursive: true });
const og = {
  nl: ['Verkoop uw verhuurde woning.', 'Uw huurders blijven gewoon wonen.'],
  en: ['Sell your rented home.', 'Your tenants simply stay.'],
};
for (const [lang, [l1, l2]] of Object.entries(og)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${C.polder}"/>

${mark(C.papier, C.beaconLight, 80, 70, 2.6)}${textPath('Huurbaken', 180, 142, 52, C.papier)}
${textPath(l1, 80, 390, 60, C.papier)}${textPath(l2, 80, 470, 60, C.papier)}
<rect x="80" y="545" width="56" height="5" rx="2.5" fill="${C.beaconLight}"/>
</svg>`;
  writeFileSync(`public/og/${lang}.png`, await sharp(Buffer.from(svg)).png().toBuffer());
}
console.log('og images written');

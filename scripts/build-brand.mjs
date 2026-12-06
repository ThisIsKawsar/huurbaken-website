// Generates all Huurbaken brand assets (logo SVGs, favicons, social image).
// Wordmark text is converted to outlined paths so the SVGs render identically
// everywhere, without needing the font installed.
//
//   node scripts/build-brand.mjs
//
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const out = (p) => new URL(p, root);
mkdirSync(out('brand/'), { recursive: true });
mkdirSync(out('public/'), { recursive: true });

export const COLORS = {
  harbour: '#0E2B3A', // Diepzee / Harbour Navy – primary
  amber: '#F0A23B', // Baken Amber – accent / CTA
  quay: '#2E6E68', // Kade Groen / Quay Teal – secondary
  sand: '#F5EFE4', // Zandsteen / Sandstone – background
  brick: '#B5553C', // Baksteen / Brick – illustration accent
  ink: '#14212B', // body text
};

const toAB = (buf) => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const fontSemi = opentype.parse(
  toAB(readFileSync(out('node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff')))
);

// Lay glyphs out by hand: opentype.js's GPOS kerning lookup returns NaN for a
// few pairs in this font, which would poison every glyph after it.
function layout(font, text, x, y, size) {
  const scale = size / font.unitsPerEm;
  const glyphs = font.stringToGlyphs(text);
  const paths = [];
  let cx = x;
  glyphs.forEach((g, i) => {
    paths.push(g.getPath(cx, y, size));
    let adv = g.advanceWidth * scale;
    const next = glyphs[i + 1];
    if (next) {
      const k = font.getKerningValue(g, next);
      if (Number.isFinite(k)) adv += k * scale;
    }
    cx += adv;
  });
  return paths;
}

// Defensive: drop any non-finite point so one bad glyph can't break the outline.
const ok = (...n) => n.every((v) => Number.isFinite(v));
function sanitize(c) {
  if (c.type === 'Z') return [c];
  if (!ok(c.x, c.y)) return [];
  if (c.type === 'Q' && !ok(c.x1, c.y1)) return [{ type: 'L', x: c.x, y: c.y }];
  if (c.type === 'C' && !ok(c.x1, c.y1, c.x2, c.y2)) return [{ type: 'L', x: c.x, y: c.y }];
  return [c];
}

// opentype.js's own toPathData() rounding can emit "NaN"; serialise ourselves.
const n = (v) => String(+v.toFixed(2));
function toD(cmds) {
  return cmds
    .map((c) => {
      if (c.type === 'M' || c.type === 'L') return `${c.type}${n(c.x)} ${n(c.y)}`;
      if (c.type === 'Q') return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
      if (c.type === 'C') return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
      return 'Z';
    })
    .join('');
}

/** Outline text → { d, width } positioned with its left edge at x and baseline at y. */
function textPath(font, text, x, y, size) {
  const probe = layout(font, text, 0, 0, size);
  const x1 = Math.min(...probe.map((p) => p.getBoundingBox().x1).filter(Number.isFinite));
  const x2 = Math.max(...probe.map((p) => p.getBoundingBox().x2).filter(Number.isFinite));
  const d = layout(font, text, x - x1, y, size)
    .map((p) => {
      return toD(p.commands.flatMap(sanitize));
    })
    .filter(Boolean)
    .join(' ');
  return { d, width: x2 - x1 };
}

// ── The mark: a house whose roof sends out beacon light ("baken" = beacon) ──
function mark({ house, door, rays }) {
  return `
  <g stroke-linecap="round" stroke-linejoin="round">
    <path d="M32 4v6M19 9l3.5 4.5M45 9l-3.5 4.5" stroke="${rays}" stroke-width="4" fill="none"/>
    <path d="M32 19 55 36.5V56H9V36.5Z" fill="${house}" stroke="${house}" stroke-width="4"/>
    <path d="M26 58V47a6 6 0 0 1 12 0v11Z" fill="${door}"/>
  </g>`;
}

function horizontalLogo({ house, door, rays, text }) {
  const wm = textPath(fontSemi, 'Huurbaken', 76, 56, 46);
  const w = Math.ceil(76 + wm.width + 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 64" width="${w}" height="64" role="img" aria-label="Huurbaken">
  <title>Huurbaken</title>${mark({ house, door, rays })}
  <path d="${wm.d}" fill="${text}"/>
</svg>
`;
}

function stackedLogo({ house, door, rays, text }) {
  const size = 46;
  const probe = textPath(fontSemi, 'Huurbaken', 0, 0, size);
  const w = Math.ceil(probe.width + 8);
  const wm = textPath(fontSemi, 'Huurbaken', 4, 118, size);
  const mx = (w - 64) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 132" width="${w}" height="132" role="img" aria-label="Huurbaken">
  <title>Huurbaken</title>
  <g transform="translate(${mx} 0)">${mark({ house, door, rays })}</g>
  <path d="${wm.d}" fill="${text}"/>
</svg>
`;
}

const markSvg = (c) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Huurbaken">${mark(c)}
</svg>
`;

// Favicon: sand house + amber light on a harbour-navy tile (reads well at 16 px)
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="${COLORS.harbour}"/>
  <g transform="translate(6.4 5.5) scale(.8)">${mark({ house: COLORS.sand, door: COLORS.amber, rays: COLORS.amber })}</g>
</svg>
`;

const C = COLORS;
const files = {
  'brand/huurbaken-logo.svg': horizontalLogo({ house: C.harbour, door: C.amber, rays: C.amber, text: C.harbour }),
  'brand/huurbaken-logo-white.svg': horizontalLogo({ house: '#FFFFFF', door: C.amber, rays: C.amber, text: '#FFFFFF' }),
  'brand/huurbaken-logo-stacked.svg': stackedLogo({ house: C.harbour, door: C.amber, rays: C.amber, text: C.harbour }),
  'brand/huurbaken-mark.svg': markSvg({ house: C.harbour, door: C.amber, rays: C.amber }),
  'brand/favicon.svg': faviconSvg,
  'public/favicon.svg': faviconSvg,
  'public/logo.svg': horizontalLogo({ house: C.harbour, door: C.amber, rays: C.amber, text: C.harbour }),
};
for (const [p, svg] of Object.entries(files)) writeFileSync(out(p), svg);

// ── Raster icons ──
const png = (svg, size) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer();
const sizes = { 'apple-touch-icon.png': 180, 'icon-192.png': 192, 'icon-512.png': 512 };
for (const [name, s] of Object.entries(sizes)) {
  const buf = await png(faviconSvg, s);
  writeFileSync(out(`public/${name}`), buf);
  writeFileSync(out(`brand/${name}`), buf);
}

// favicon.ico with embedded PNGs (16, 32, 48)
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(icoSizes.map((s) => png(faviconSvg, s)));
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach((buf, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(icoSizes[i], e);
  header.writeUInt8(icoSizes[i], e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(buf.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += buf.length;
});
const ico = Buffer.concat([header, ...pngs]);
writeFileSync(out('public/favicon.ico'), ico);
writeFileSync(out('brand/favicon.ico'), ico);

// ── Social share image (1200×630) ──
function ogImage(line1, line2) {
  const l1 = textPath(fontSemi, line1, 96, 360, 68);
  const l2 = textPath(fontSemi, line2, 96, 440, 34);
  const wm = textPath(fontSemi, 'Huurbaken', 196, 196, 64);
  let windows = '';
  // a row of lit windows along the bottom, echoing the site illustrations
  for (let i = 0; i < 24; i++) {
    const x = 60 + i * 46;
    const lit = [2, 5, 6, 11, 15, 18, 21].includes(i);
    windows += `<rect x="${x}" y="560" width="26" height="34" rx="3" fill="${lit ? C.amber : '#1B4257'}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="${C.harbour}"/>
  <circle cx="1080" cy="110" r="250" fill="none" stroke="${C.amber}" stroke-opacity=".25" stroke-width="2"/>
  <circle cx="1080" cy="110" r="170" fill="none" stroke="${C.amber}" stroke-opacity=".15" stroke-width="2"/>
  <g transform="translate(96 120) scale(1.4)">${mark({ house: '#FFFFFF', door: C.amber, rays: C.amber })}</g>
  <path d="${wm.d}" fill="#FFFFFF"/>
  <path d="${l1.d}" fill="#FFFFFF"/>
  <path d="${l2.d}" fill="${C.amber}"/>
  ${windows}
</svg>`;
}
const og = [
  ['og-nl.png', 'Wij kopen verhuurde woningen.', 'De huurder blijft. U ontvangt een eerlijk bod.'],
  ['og-en.png', 'We buy rented homes.', 'Your tenants stay. You get a fair offer.'],
];
for (const [name, a, b] of og) {
  const svg = ogImage(a, b);
  if (process.env.DEBUG_OG) writeFileSync(`${process.env.DEBUG_OG}/${name}.svg`, svg);
  await sharp(Buffer.from(svg)).png().toFile(new URL(`public/${name}`, root).pathname);
}

console.log('Brand assets written to /brand and /public');

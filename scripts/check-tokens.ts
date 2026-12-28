import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { designTokens } from '../src/lib/design-tokens.ts';
import { CV_PDF_HREF, NAV_ITEMS } from '../src/lib/nav.ts';
import { LAB_GALLERY, LAB_ITEMS } from '../src/lib/lab.ts';

assert.equal(designTokens.colors.dark.bg, '#1C1C1C');
assert.equal(designTokens.colors.dark.surface, '#232323');
assert.equal(designTokens.colors.dark.fg, '#EDEDED');
assert.equal(designTokens.colors.dark.muted, '#9B9B9B');
assert.equal(designTokens.colors.dark.line, '#2E2E2E');
assert.equal(designTokens.colors.dark.dash, '#333333');
assert.equal(designTokens.colors.dark.tech, '#525252');
assert.equal(designTokens.colors.light.bg, '#FAFAFA');
assert.equal(designTokens.colors.light.surface, '#F2F2F2');
assert.equal(designTokens.colors.light.fg, '#171717');
assert.equal(designTokens.safeMargin.desktop, '180px');
assert.equal(designTokens.safeMargin.mobile, '20px');
assert.equal(designTokens.grid.desktop.columns, 12);
assert.equal(designTokens.grid.desktop.container, '1080px');
assert.equal(designTokens.grid.mobile.columns, 4);
assert.equal(designTokens.grid.mobile.gutter, '14px');
assert.equal(designTokens.typography.logo.fontSize, '18px');
assert.equal(designTokens.typography.logo.fontWeight, 600);
assert.equal(designTokens.typography.hero.fontSize, '68px');
assert.equal(designTokens.typography.hero.mobile.fontSize, '44px');
assert.equal(designTokens.backgrounds.annotationColor, '#525252');
assert.equal(CV_PDF_HREF, '/NicolasGonzalez-en.pdf');
assert.deepEqual(
  NAV_ITEMS.map((item) => item.key),
  ['work', 'lab', 'cv', 'contact'],
);
assert.equal(NAV_ITEMS.find((item) => item.key === 'lab')?.href, '/lab');
assert.equal(LAB_ITEMS.length, 5);
assert.deepEqual(
  LAB_ITEMS.map((item) => item.id),
  ['izkito', 'vlogs', 'music', 'drawings', 'designSystem'],
);
assert.equal(LAB_ITEMS[0].id, 'izkito');
assert.equal(LAB_ITEMS[4].href, '/lab/design-system');
assert.equal(JSON.stringify(LAB_ITEMS).toLowerCase().includes('oled'), false);
assert.equal(designTokens.brand.izkito, '#00D4FF');
assert.equal(LAB_GALLERY.izkito.className.includes('col-span-6'), true);
assert.equal(LAB_GALLERY.vlogs.className.includes('col-start-8'), true);
assert.equal(LAB_GALLERY.music.className.includes('col-span-4'), true);
assert.equal(LAB_GALLERY.drawings.className.includes('col-start-6'), true);

const en = JSON.parse(readFileSync(new URL('../messages/en.json', import.meta.url), 'utf8')) as {
  lab: { izkito: { detail: string }; lead: string };
};
const es = JSON.parse(readFileSync(new URL('../messages/es.json', import.meta.url), 'utf8')) as {
  lab: { izkito: { detail: string }; lead: string };
};
assert.equal(en.lab.izkito.detail, 'Waveshare ESP32-S3 touch LCD');
assert.equal(es.lab.izkito.detail, 'Waveshare ESP32-S3 touch LCD');
assert.equal(
  en.lab.lead,
  'Outside client work: Izkito, vlogs, music, drawings and doodles, and the design system behind this site.',
);
assert.equal(
  es.lab.lead,
  'Fuera del trabajo: Izkito, vlogs, música, dibujos y garabatos, y el design system de este sitio.',
);
assert.equal(JSON.stringify(en).toLowerCase().includes('oled'), false);
assert.equal(JSON.stringify(es).toLowerCase().includes('oled'), false);

console.log('design-tokens check ok');

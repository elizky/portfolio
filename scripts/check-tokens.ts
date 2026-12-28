import assert from 'node:assert/strict';
import { designTokens } from '../src/lib/design-tokens.ts';
import { CV_PDF_HREF, NAV_ITEMS } from '../src/lib/nav.ts';
import { SITE_EMAIL } from '../src/lib/site.ts';
import { getWork, WORK, WORK_SLUGS } from '../src/lib/work.ts';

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
assert.equal(designTokens.backgrounds.readableMeta, '#9B9B9B');
assert.equal(designTokens.brand.kinecta, '#70CBFF');
assert.equal(designTokens.brand.calculizky, '#7C3AED');
assert.equal(designTokens.brand.bitacorizky, '#F97316');
assert.equal(designTokens.brand.gastizky, '#7C3AED');
assert.equal(designTokens.brand.izkito, '#22C55E');
assert.equal(designTokens.brand.fulbito, '#3D7A47');
assert.equal(designTokens.brand.dividizky, '#22C55E');
assert.equal(CV_PDF_HREF, '/NicolasGonzalez-en.pdf');
assert.deepEqual(
  NAV_ITEMS.map((item) => item.key),
  ['work', 'lab', 'cv', 'contact'],
);
assert.equal(NAV_ITEMS[0].href, '/work');
assert.equal(SITE_EMAIL, 'nigd22@gmail.com');
assert.deepEqual([...WORK_SLUGS], [
  'kinecta',
  'calculizky',
  'bitacorizky',
  'dividizky',
  'fondo-agencia',
  'fulbito',
]);
assert.equal(WORK.length, 6);
const kinecta = getWork('kinecta');
assert.ok(kinecta);
assert.equal(kinecta.accent, designTokens.brand.kinecta);
assert.equal(kinecta.liveUrl, undefined);
assert.equal(
  kinecta.stack,
  'Next.js 16 · React 19 · TypeScript · Tailwind CSS · Radix UI · Prisma · PostgreSQL (Neon) · NextAuth',
);
assert.equal(kinecta.stack.includes('Supabase'), false);
const bitacorizky = getWork('bitacorizky');
assert.ok(bitacorizky);
assert.equal(bitacorizky.accent, designTokens.brand.bitacorizky);
assert.equal(bitacorizky.stack.includes('Firebase'), false);
assert.ok(bitacorizky.stack.includes('Auth.js'));
assert.ok(bitacorizky.stack.includes('Prisma'));
assert.ok(bitacorizky.stack.includes('PostgreSQL (Neon)'));
const fulbito = getWork('fulbito');
assert.ok(fulbito);
assert.equal(fulbito.liveUrl, undefined);
assert.equal(fulbito.accent, designTokens.brand.fulbito);
const fondo = getWork('fondo-agencia');
assert.ok(fondo);
assert.equal(fondo.accent, undefined);
const serialized = JSON.stringify(WORK);
assert.equal(serialized.includes('tongapp'), false);
assert.equal(serialized.includes('kinecta.izky'), false);
assert.equal(kinecta.stack.includes('Supabase'), false);

console.log('design-tokens check ok');

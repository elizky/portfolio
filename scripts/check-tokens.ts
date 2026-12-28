import assert from 'node:assert/strict';
import { designTokens } from '../src/lib/design-tokens.ts';
import { CV_PDF_HREF, NAV_ITEMS } from '../src/lib/nav.ts';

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

console.log('design-tokens check ok');

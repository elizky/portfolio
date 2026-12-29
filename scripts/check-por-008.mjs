import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const SPOTIFY = 'https://open.spotify.com/artist/1TLNdNsxQmjBxwRsIZECVG';
const YT_MUSIC = 'https://www.youtube.com/@izkymusica';
const YT_VLOGS = 'https://www.youtube.com/@soyelizky';
const VIEWPORTS = [
  { width: 360, height: 780 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];
const LOCALES = ['en', 'es'];
const IGNORE = /speed-insights|umami\.is|cloud\.umami/;

function cookie(locale) {
  return { name: 'NEXT_LOCALE', value: locale, url: BASE };
}

async function assertNoOverflow(page, label) {
  const { inner, scroll } = await page.evaluate(() => ({
    inner: window.innerWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  assert.ok(
    scroll <= inner + 1,
    `${label}: scrollWidth ${scroll} > innerWidth ${inner}`,
  );
}

async function consoleErrors(page) {
  const errors = [];
  page.on('response', (res) => {
    if (res.status() >= 400 && !IGNORE.test(res.url())) {
      errors.push(`${res.status()} ${res.url()}`);
    }
  });
  page.on('pageerror', (err) => {
    if (!IGNORE.test(String(err))) errors.push(String(err));
  });
  return errors;
}

function hrefOf(el, attr = 'href') {
  return el.evaluate((node, key) => node.getAttribute(key), attr);
}

const browser = await chromium.launch({ headless: true });

for (const locale of LOCALES) {
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({
      viewport,
      hasTouch: viewport.width < 768,
    });
    await context.route(/youtube\.com|spotify\.com/, (route) =>
      route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<html>ok</html>',
      }),
    );
    await context.addCookies([cookie(locale)]);
    const page = await context.newPage();
    const errors = await consoleErrors(page);
    const label = `${locale} ${viewport.width}`;
    const galleryName = locale === 'es' ? 'Galería' : 'Gallery';
    const listName = locale === 'es' ? 'Lista' : 'List';

    await page.goto(`${BASE}/lab`, { waitUntil: 'networkidle' });
    await page.getByRole('tab', { name: locale === 'es' ? 'Todos' : 'All' }).click();
    await page.getByRole('button', { name: galleryName }).click();

    const nested = await page.evaluate(() => document.querySelectorAll('a a').length);
    assert.equal(nested, 0, `${label} gallery nested <a>`);

    const izkitoCard = page.locator('.lab-card .lab-stretched[href="/lab/izkito"]');
    const vlogsCard = page.locator(`.lab-card .lab-stretched[href="${YT_VLOGS}"]`);
    const drawingsCard = page.locator('.lab-card .lab-stretched[href="/lab/drawings"]');
    const dsCard = page.locator('.lab-card .lab-stretched[href="/lab/design-system"]');
    const musicCard = page.locator(`.lab-card .lab-stretched[href="${SPOTIFY}"]`);
    const musicYt = page.locator(`.lab-card .dest-secondary[href="${YT_MUSIC}"]`);
    assert.equal(await izkitoCard.count(), 1, `${label} gallery izkito`);
    assert.equal(await vlogsCard.count(), 1, `${label} gallery vlogs`);
    assert.equal(await drawingsCard.count(), 1, `${label} gallery drawings`);
    assert.equal(await dsCard.count(), 1, `${label} gallery design system`);
    assert.equal(await musicCard.count(), 1, `${label} gallery music`);
    assert.equal(await hrefOf(musicCard), SPOTIFY, `${label} gallery music href`);
    assert.equal(await musicCard.getAttribute('target'), '_blank');
    assert.match(await musicCard.getAttribute('rel') ?? '', /noopener/);
    assert.equal(await vlogsCard.getAttribute('target'), '_blank');
    assert.match(await vlogsCard.getAttribute('rel') ?? '', /noopener/);
    assert.equal(await musicYt.count(), 1, `${label} gallery music youtube`);
    assert.equal(await musicYt.getAttribute('target'), '_blank');
    assert.match(await musicYt.getAttribute('rel') ?? '', /noopener/);

    await drawingsCard.first().click();
    await page.waitForURL('**/lab/drawings');
    assert.match(page.url(), /\/lab\/drawings$/);

    await page.goto(`${BASE}/lab`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: listName }).click();
    assert.equal(
      await page.evaluate(() => document.querySelectorAll('a a').length),
      0,
      `${label} list nested <a>`,
    );

    const izkitoRow = page.locator('.lab-row .lab-stretched[href="/lab/izkito"]');
    const vlogsRow = page.locator(`.lab-row .lab-stretched[href="${YT_VLOGS}"]`);
    const drawingsRow = page.locator('.lab-row .lab-stretched[href="/lab/drawings"]');
    const dsRow = page.locator('.lab-row .lab-stretched[href="/lab/design-system"]');
    const musicRow = page.locator(`.lab-row .lab-stretched[href="${SPOTIFY}"]`);
    const musicRowYt = page.locator(`.lab-row .dest-secondary[href="${YT_MUSIC}"]`);
    assert.equal(await izkitoRow.count(), 1, `${label} list izkito`);
    assert.equal(await vlogsRow.count(), 1, `${label} list vlogs`);
    assert.equal(await drawingsRow.count(), 1, `${label} list drawings`);
    assert.equal(await dsRow.count(), 1, `${label} list design system`);
    assert.equal(await musicRow.count(), 1, `${label} list music`);
    assert.equal(await hrefOf(musicRow), SPOTIFY);
    assert.equal(await musicRow.getAttribute('target'), '_blank');
    assert.match(await musicRow.getAttribute('rel') ?? '', /noopener/);
    assert.equal(await musicRowYt.count(), 1, `${label} list music youtube`);
    assert.equal(await hrefOf(musicRowYt), YT_MUSIC);
    const cursor = await page
      .locator('.lab-row:has(.lab-stretched[href="/lab/drawings"])')
      .evaluate((el) => getComputedStyle(el).cursor);
    assert.equal(cursor, 'pointer', `${label} drawings row cursor`);

    if (viewport.width === 390) {
      const overflow = await page.evaluate(() => {
        const notes = [...document.querySelectorAll('.lab-view-list .bp-note')];
        return notes.map((el) => {
          const r = el.getBoundingClientRect();
          return { right: r.right, text: el.textContent ?? '' };
        });
      });
      for (const note of overflow) {
        assert.ok(
          note.right <= viewport.width + 1,
          `${label} note overflow x=${note.right} ${note.text.slice(0, 40)}`,
        );
      }
    }

    const [popup] = await Promise.all([
      page.waitForEvent('popup'),
      musicRowYt.click(),
    ]);
    assert.match(popup.url(), /izkymusica/, `${label} secondary youtube`);
    assert.equal(popup.url().includes('spotify'), false, `${label} secondary not spotify`);
    await popup.close();

    await drawingsRow.first().click();
    await page.waitForURL('**/lab/drawings');

    await page.goto(`${BASE}/lab/drawings`, { waitUntil: 'networkidle' });
    const empty = page.locator('.dr-empty-frame');
    assert.equal(await empty.count(), 1, `${label} empty state`);
    assert.equal(await page.locator('.drawing-btn').count(), 0, `${label} no production drawings`);
    const emptyTitle = locale === 'es' ? 'Todavía no hay dibujos' : 'No drawings yet';
    assert.equal(await page.locator('.dr-empty-title').innerText(), emptyTitle);
    await assertNoOverflow(page, `${label} /lab/drawings empty`);
    assert.equal(errors.length, 0, `${label} console: ${errors}`);

    await context.close();
  }
}

{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addCookies([cookie('en')]);
  const page = await context.newPage();
  const errors = await consoleErrors(page);
  await page.goto(`${BASE}/lab/drawings?fixture=1`, { waitUntil: 'networkidle' });
  const figures = page.locator('.drawing');
  assert.equal(await figures.count(), 11, 'fixture count');
  const spans = await figures.evaluateAll((nodes) =>
    nodes.map((el) => Number(el.getAttribute('data-span-lg'))),
  );
  assert.deepEqual(spans, [3, 6, 3, 6, 3, 3, 6, 3, 6, 3, 3]);
  const widths = await page.locator('.drawing-frame').evaluateAll((nodes) =>
    nodes.map((el) => Math.round(el.getBoundingClientRect().width)),
  );
  assert.ok(Math.abs(widths[0] - 252) <= 2, `span3 width ${widths[0]}`);
  assert.ok(Math.abs(widths[1] - 528) <= 2, `span6 width ${widths[1]}`);

  await page.locator('.drawing-btn').nth(1).click();
  const dialog = page.locator('[role="dialog"]');
  await dialog.waitFor({ state: 'visible' });
  assert.equal(await dialog.getAttribute('data-lb-index'), '1');
  const openedOn = await page.evaluate(() => document.activeElement?.getAttribute('role'));
  assert.equal(openedOn, 'dialog', 'focus dialog after image click');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  const focused = await page.evaluate(() => document.activeElement?.getAttribute('aria-label'));
  assert.match(focused ?? '', /Ejemplo 02/);

  await page.locator('.drawing-btn').first().click();
  await dialog.waitFor({ state: 'visible' });
  await page.keyboard.press('ArrowRight');
  assert.equal(await dialog.getAttribute('data-lb-index'), '1');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await dialog.getAttribute('data-lb-index'), '0');

  await page.locator('[data-lb-close]').focus();
  for (let i = 0; i < 6; i += 1) await page.keyboard.press('Tab');
  const trapped = await page.evaluate(() => {
    const root = document.querySelector('[role="dialog"]');
    return Boolean(root && root.contains(document.activeElement));
  });
  assert.equal(trapped, true, 'focus trapped');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  assert.equal(errors.length, 0, `fixture 1440 console: ${errors}`);
  await context.close();
}

{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  await context.addCookies([cookie('en')]);
  const page = await context.newPage();
  await page.goto(`${BASE}/lab/drawings?fixture=1`, { waitUntil: 'networkidle' });
  const sm = await page.locator('.drawing').evaluateAll((nodes) =>
    nodes.map((el) => Number(el.getAttribute('data-span-sm'))),
  );
  assert.deepEqual(sm, [2, 4, 2, 4, 2, 2, 4, 2, 4, 2, 2]);
  await page.locator('.drawing-btn').first().click();
  const dialog = page.locator('[role="dialog"]');
  await dialog.waitFor({ state: 'visible' });
  const box = await page.locator('.lb-img').boundingBox();
  assert.ok(box, 'lightbox image box');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 80, box.y + box.height / 2, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(80);
  assert.equal(await dialog.getAttribute('data-lb-index'), '1');
  await page.keyboard.press('Escape');
  await context.close();
}

{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  await context.addCookies([cookie('en')]);
  const page = await context.newPage();
  await page.goto(`${BASE}/lab/drawings?fixture=1`, { waitUntil: 'networkidle' });
  await page.locator('.drawing-btn').first().click();
  const dialog = page.locator('[role="dialog"]');
  await dialog.waitFor({ state: 'visible' });
  const transform = await page.locator('.lb-img').evaluate((el) => getComputedStyle(el).transform);
  assert.ok(transform === 'none' || transform === 'matrix(1, 0, 0, 1, 0, 0)', transform);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  await context.close();
}

{
  const src = readFileSync(new URL('../src/lib/drawings.ts', import.meta.url), 'utf8');
  assert.match(src, /if \(env\.VERCEL_ENV === 'production'\) return false;/);
  assert.match(src, /if \(env\.VERCEL_ENV === 'preview'\) return true;/);
  function allow(env) {
    if (env.VERCEL_ENV === 'production') return false;
    if (env.VERCEL_ENV === 'preview') return true;
    return env.NODE_ENV !== 'production' || env.ALLOW_DRAWINGS_FIXTURE === '1';
  }
  assert.equal(allow({ VERCEL_ENV: 'production', ALLOW_DRAWINGS_FIXTURE: '1' }), false);
  assert.equal(allow({ VERCEL_ENV: 'preview', NODE_ENV: 'production' }), true);
  assert.equal(allow({ NODE_ENV: 'production' }), false);
  assert.equal(allow({ NODE_ENV: 'development' }), true);
}

{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  await context.addCookies([cookie('en')]);
  const page = await context.newPage();
  await page.goto(`${BASE}/lab/drawings?fixture=1`, { waitUntil: 'networkidle' });
  await page.locator('.drawing-btn').first().click();
  const dialog = page.locator('[role="dialog"]');
  await dialog.waitFor({ state: 'visible' });
  await page.waitForTimeout(320);
  const box = await page.locator('.lb-img').boundingBox();
  assert.ok(box, 'lightbox image for tap/deadzone');
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.up();
  await page.waitForTimeout(80);
  assert.equal(await dialog.count(), 1, 'tap on image keeps lightbox open');
  assert.equal(await dialog.getAttribute('data-lb-index'), '0');
  const afterTap = await page.evaluate(() => document.activeElement?.getAttribute('role'));
  assert.equal(afterTap, 'dialog', 'focus stays on dialog after image tap');

  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 3, cy, { steps: 2 });
  await page.mouse.up();
  await page.waitForTimeout(80);
  assert.equal(await dialog.getAttribute('data-lb-index'), '0', '8px deadzone ignores 3px swipe');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  await context.close();
}

{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addCookies([cookie('en')]);
  const page = await context.newPage();
  await page.goto(`${BASE}/lab/drawings?fixture=1`, { waitUntil: 'networkidle' });

  async function visibleSpanNotes() {
    return page.locator('.dr-span-notes > .bp-note').evaluateAll((els) =>
      els
        .filter((el) => getComputedStyle(el).display !== 'none')
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            top: Math.round(r.top),
            height: r.height,
            width: r.width,
            text: el.textContent ?? '',
          };
        }),
    );
  }

  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const vis = await visibleSpanNotes();
    assert.equal(vis.length, 2, `span notes at ${width}: ${vis.length}`);
    assert.equal(
      vis.some((n) => n.text.includes('portrait')),
      false,
      `short span at ${width}`,
    );
    assert.equal(vis[0].top, vis[1].top, `one line at ${width}`);
    assert.ok(vis[0].height <= 22, `span height ${vis[0].height} at ${width}`);
    assert.ok(vis[1].height <= 22, `button height ${vis[1].height} at ${width}`);
    const combined = vis[0].width + vis[1].width + 16;
    assert.ok(combined <= 1080, `notes ${combined}px at ${width}`);
  }
  await context.close();
}

async function measureCls(url) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addCookies([cookie('en')]);
  await context.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__cls += entry.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const metaLoading = await page.locator('.dr-meta').evaluate((el) => el.getBoundingClientRect().top);
  const anchorLoading = await page
    .locator('.dr-empty-frame, .drawings-grid')
    .first()
    .evaluate((el) => el.getBoundingClientRect().top);
  await page.waitForLoadState('networkidle');
  const metaLoaded = await page.locator('.dr-meta').evaluate((el) => el.getBoundingClientRect().top);
  const anchorLoaded = await page
    .locator('.dr-empty-frame, .drawings-grid')
    .first()
    .evaluate((el) => el.getBoundingClientRect().top);
  const cls = await page.evaluate(() => window.__cls);
  await context.close();
  return { cls, metaLoading, metaLoaded, anchorLoading, anchorLoaded };
}

{
  const empty = await measureCls(`${BASE}/lab/drawings`);
  assert.ok(Math.abs(empty.metaLoading - empty.metaLoaded) <= 1, `empty meta jump ${empty.metaLoading} → ${empty.metaLoaded}`);
  assert.ok(
    Math.abs(empty.anchorLoading - empty.anchorLoaded) <= 1,
    `empty frame jump ${empty.anchorLoading} → ${empty.anchorLoaded}`,
  );
  assert.ok(empty.cls < 0.1, `empty CLS ${empty.cls}`);

  const fixture = await measureCls(`${BASE}/lab/drawings?fixture=1`);
  assert.ok(
    Math.abs(fixture.metaLoading - fixture.metaLoaded) <= 1,
    `fixture meta jump ${fixture.metaLoading} → ${fixture.metaLoaded}`,
  );
  assert.ok(
    Math.abs(fixture.anchorLoading - fixture.anchorLoaded) <= 1,
    `fixture grid jump ${fixture.anchorLoading} → ${fixture.anchorLoaded}`,
  );
  assert.ok(fixture.cls < 0.1, `fixture CLS ${fixture.cls}`);
}

{
  const loadingSrc = readFileSync(new URL('../src/app/lab/drawings/loading.tsx', import.meta.url), 'utf8');
  assert.equal(loadingSrc.includes('drawing-skel'), false);
  assert.equal(loadingSrc.includes('mt-16'), false);
}

await browser.close();
console.log('por-008 check ok');

import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const VIEWPORTS = [
  { width: 360, height: 780 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];
const LOCALES = ['en', 'es'];

const browser = await chromium.launch({ headless: true });

function cookie(locale) {
  return {
    name: 'NEXT_LOCALE',
    value: locale,
    url: BASE,
  };
}

async function assertNoOverflow(page, label) {
  const { inner, scroll } = await page.evaluate(() => ({
    inner: window.innerWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  assert.ok(
    scroll <= inner,
    `${label}: scrollWidth ${scroll} > innerWidth ${inner}`,
  );
}

async function assertImages(page, label) {
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll('img')) {
      img.scrollIntoView({ block: 'center' });
      if (img.complete && img.naturalWidth > 0) continue;
      await new Promise((resolve, reject) => {
        const t = setTimeout(
          () => reject(new Error(`timeout ${img.currentSrc || img.src}`)),
          8000,
        );
        img.addEventListener(
          'load',
          () => {
            clearTimeout(t);
            resolve();
          },
          { once: true },
        );
        img.addEventListener(
          'error',
          () => {
            clearTimeout(t);
            reject(new Error(`error ${img.currentSrc || img.src}`));
          },
          { once: true },
        );
      });
    }
    window.scrollTo(0, 0);
  });
  const broken = await page.evaluate(() =>
    [...document.querySelectorAll('img')]
      .filter((img) => img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
  );
  assert.equal(broken.length, 0, `${label}: images with naturalWidth 0: ${broken}`);
}

async function assertNotes(page, label) {
  const overflow = await page.evaluate(() => {
    const vw = window.innerWidth;
    const hits = [];
    for (const el of document.querySelectorAll('.bp-note')) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) continue;
      if (rect.right > vw + 1) {
        hits.push({ text: el.textContent, right: rect.right, vw });
      }
      const parent = el.closest('[class*="col-span"], [class*="col-start"]');
      if (parent) {
        const box = parent.getBoundingClientRect();
        if (rect.right > box.right + 2) {
          hits.push({
            text: el.textContent,
            noteRight: rect.right,
            colRight: box.right,
          });
        }
      }
    }
    return hits;
  });
  assert.equal(
    overflow.length,
    0,
    `${label}: bp-note overflow ${JSON.stringify(overflow)}`,
  );
}

const IGNORE = /speed-insights|umami\.is|cloud\.umami/;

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

for (const locale of LOCALES) {
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({ viewport });
    await context.addCookies([cookie(locale)]);
    const page = await context.newPage();
    const errors = await consoleErrors(page);
    const label = `${locale} ${viewport.width}`;

    await page.goto(`${BASE}/lab/izkito`, { waitUntil: 'networkidle' });
    await page.waitForSelector('h1');
    assert.equal(await page.locator('h1').innerText(), 'Izkito');
    await assertImages(page, `${label} /lab/izkito`);
    await assertNoOverflow(page, `${label} /lab/izkito`);
    await assertNotes(page, `${label} /lab/izkito`);
    assert.equal(errors.length, 0, `${label} /lab/izkito console: ${errors}`);

    const body = (await page.locator('body').innerText()).toLowerCase();
    assert.equal(body.includes('oled'), false, `${label}: OLED in body`);
    assert.equal(body.includes('17420'), false, `${label}: port in body`);
    assert.equal(body.includes('127.0.0.1'), false, `${label}: localhost in body`);
    const headings = (await page.locator('h2').allInnerTexts()).map((t) =>
      t.toLowerCase(),
    );
    assert.equal(
      headings.some((t) => t === 'in progress' || t === 'en curso'),
      false,
      `${label}: in-progress heading ${headings}`,
    );

    const galleryName = locale === 'es' ? 'Galería' : 'Gallery';
    const listName = locale === 'es' ? 'Lista' : 'List';

    await page.goto(`${BASE}/lab`, { waitUntil: 'networkidle' });
    await page.getByRole('tab', { name: locale === 'es' ? 'Todos' : 'All' }).click();
    await page.getByRole('button', { name: galleryName }).click();
    const galleryCard = page.locator('a.lab-card[href="/lab/izkito"]');
    assert.ok((await galleryCard.count()) >= 1, `${label}: gallery card missing`);
    await galleryCard.first().click();
    await page.waitForURL('**/lab/izkito');
    assert.match(page.url(), /\/lab\/izkito$/);

    await page.goto(`${BASE}/lab`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: listName }).click();
    const listRow = page.locator('a.lab-row[href="/lab/izkito"]');
    assert.ok((await listRow.count()) >= 1, `${label}: list row missing`);
    const cursor = await listRow.first().evaluate((el) => getComputedStyle(el).cursor);
    assert.equal(cursor, 'pointer', `${label}: list row cursor`);
    await listRow.first().click();
    await page.waitForURL('**/lab/izkito');
    assert.match(page.url(), /\/lab\/izkito$/);

    await context.close();
  }
}

await browser.close();
console.log('izkito check ok');

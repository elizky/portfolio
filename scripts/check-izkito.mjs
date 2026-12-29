import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, mkdirSync } from 'node:fs';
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

{
  const context = await browser.newContext();
  await context.addInitScript(() => {
    localStorage.setItem('izky-lab-view', 'list');
  });
  const page = await context.newPage();
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (route.request().resourceType() === 'script' && url.includes('/_next/')) {
      return route.abort();
    }
    return route.continue();
  });
  await page.goto(`${BASE}/lab`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.lab-toggle[data-view="list"]', { state: 'attached' });
  const first = await page.evaluate(() => {
    const g = document.querySelector('.lab-toggle[data-view="gallery"]');
    const l = document.querySelector('.lab-toggle[data-view="list"]');
    const gs = getComputedStyle(g);
    const ls = getComputedStyle(l);
    return {
      html: document.documentElement.getAttribute('data-lab-view'),
      galleryPressed: g.getAttribute('aria-pressed'),
      listPressed: l.getAttribute('aria-pressed'),
      listBg: ls.backgroundColor,
      galleryColor: gs.color,
      ready: document.querySelector('.lab-view-switch')?.classList.contains('is-ready') ?? false,
    };
  });
  assert.equal(first.html, 'list', `first-frame data-lab-view ${JSON.stringify(first)}`);
  assert.equal(first.galleryPressed, null, `first-frame gallery aria-pressed ${JSON.stringify(first)}`);
  assert.equal(first.listPressed, null, `first-frame list aria-pressed ${JSON.stringify(first)}`);
  assert.equal(first.ready, false);
  assert.equal(first.listBg, 'rgb(35, 35, 35)');
  assert.equal(first.galleryColor, 'rgb(155, 155, 155)');
  await context.close();
}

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

const OCR_DIR = '/tmp/izkito-ocr-published';
mkdirSync(OCR_DIR, { recursive: true });
const published = readdirSync('public/images/lab/izkito').filter((f) =>
  f.endsWith('.webp'),
);
assert.ok(published.length >= 14, `expected ES+EN webps, got ${published.length}`);
for (const file of published) {
  const png = `${OCR_DIR}/${file}.png`;
  execFileSync('python3', [
    '-c',
    `from PIL import Image; Image.open('public/images/lab/izkito/${file}').save('${png}')`,
  ]);
  const text = execFileSync(
    'tesseract',
    [png, 'stdout', '-l', 'eng+spa', '--psm', '6'],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
  );
  assert.equal(
    text.includes('17420'),
    false,
    `${file} OCR still has 17420:\n${text}`,
  );
  assert.equal(
    text.includes('127.0.0.1'),
    false,
    `${file} OCR still has 127.0.0.1:\n${text}`,
  );
  assert.equal(
    /en desarrollo/i.test(text),
    false,
    `${file} OCR still has En desarrollo:\n${text}`,
  );
  if (file.endsWith('-en.webp')) {
    const editorial = [
      'pantallas actuales',
      'Bridge en Python',
      'Servicios por Internet',
      'Calendario y Recordatorios',
      'Acciones en macOS',
      'Logs unificados',
      'Ojos · 10',
      'Cejas · 7',
      'Bocas · 9',
      'estadíos de la mascota',
      'Parpadeo cada',
      'Propuesta de diseño',
      'Fila 1',
      'mostrador rotativo',
      'El borde muestra',
      'Fin del Pomodoro',
      'Mismo preview del panel',
    ];
    const hit = editorial.filter((s) =>
      text.toLowerCase().includes(s.toLowerCase()),
    );
    assert.equal(
      hit.length,
      0,
      `${file} OCR still has Spanish editorial labels: ${hit}\n${text}`,
    );
  }
}

async function assertPaddedNotCropped(page, label) {
  const hits = await page.evaluate(() => {
    const bad = [];
    for (const media of document.querySelectorAll('.media-slot-media--padded')) {
      const slot = media.closest('.media-slot');
      if (!slot) continue;
      const m = media.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      if (m.right > s.right + 0.5 || m.bottom > s.bottom + 0.5) {
        bad.push({ right: m.right, slotRight: s.right, bottom: m.bottom, slotBottom: s.bottom });
      }
      const pad = m.left - s.left;
      if (pad < 11 || pad > 13) {
        bad.push({ pad });
      }
    }
    return bad;
  });
  assert.equal(hits.length, 0, `${label}: padded crop ${JSON.stringify(hits)}`);
}

async function assertMobileNotes(page, label) {
  const visible = await page.evaluate(() =>
    [...document.querySelectorAll('.bp-note')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      })
      .map((el) => el.textContent ?? ''),
  );
  assert.ok(
    visible.some((t) => t.includes('col 1–4') && t.includes('bg: #232323')),
    `${label}: missing mobile media cota ${JSON.stringify(visible)}`,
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
    await assertPaddedNotCropped(page, `${label} /lab/izkito`);
    if (viewport.width < 1024) {
      await assertMobileNotes(page, `${label} /lab/izkito`);
      await page.goto(`${BASE}/work/kinecta`, { waitUntil: 'networkidle' });
      await assertMobileNotes(page, `${label} /work/kinecta`);
      await assertNoOverflow(page, `${label} /work/kinecta`);
    }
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
    const hoverTargets = await page.evaluate(() => {
      const card = document.querySelector('.lab-stretched[href="/lab/izkito"]');
      const dead = document.querySelector('article.lab-card .lab-thumb');
      return {
        linked: Boolean(card),
        dead: Boolean(dead),
      };
    });
    assert.equal(hoverTargets.linked, true, `${label}: linked lab thumb missing`);
    assert.equal(hoverTargets.dead, false, `${label}: leftover unlinked lab card`);
    await page.getByRole('tab', { name: locale === 'es' ? 'Todos' : 'All' }).click();
    await page.getByRole('button', { name: galleryName }).click();
    const galleryCard = page.locator('.lab-card .lab-stretched[href="/lab/izkito"]');
    assert.ok((await galleryCard.count()) >= 1, `${label}: gallery card missing`);
    await galleryCard.first().click();
    await page.waitForURL('**/lab/izkito');
    assert.match(page.url(), /\/lab\/izkito$/);

    await page.goto(`${BASE}/lab`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: listName }).click();
    const listRow = page.locator('.lab-row .lab-stretched[href="/lab/izkito"]');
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

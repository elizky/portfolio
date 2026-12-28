import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 780 },
];
const SCROLLS = [0, 300, 1200, 3000];

const browser = await chromium.launch({ headless: true });

for (const viewport of VIEWPORTS) {
  const page = await browser.newPage({ viewport });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => {
    document.documentElement.style.height = '5000px';
    document.body.style.height = '5000px';
  });

  for (const y of SCROLLS) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    const before = await page.evaluate(() => window.scrollY);
    assert.ok(
      Math.abs(before - y) <= 2,
      `${viewport.width} scrollY wanted ${y}, got ${before}`,
    );

    await page.getByRole('button', { name: 'Open menu' }).click();
    const close = page.locator('[data-menu-close]');
    await close.waitFor({ state: 'visible' });
    const box = await close.boundingBox();
    assert.ok(box, `${viewport.width}@${y}: close button has no box`);
    assert.ok(
      box.y >= 0 && box.y < 80,
      `${viewport.width}@${y}: close y=${box.y} is off-screen`,
    );

    const izky = page.locator('.menu-overlay .brand-link');
    const izkyBox = await izky.boundingBox();
    assert.ok(izkyBox, `${viewport.width}@${y}: Izky missing in overlay`);
    assert.ok(
      izkyBox.y >= 0 && izkyBox.y < 80,
      `${viewport.width}@${y}: Izky y=${izkyBox.y} is off-screen`,
    );

    await close.click();
    await close.waitFor({ state: 'hidden' });
    const after = await page.evaluate(() => window.scrollY);
    assert.ok(
      Math.abs(after - before) <= 2,
      `${viewport.width}@${y}: scroll restored ${before} → ${after}`,
    );
  }

  await page.close();
}

await browser.close();
console.log('mobile-menu check ok');

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('../automation-studio/node_modules/playwright');

(async () => {
  assert.ok(fs.existsSync(path.join(__dirname, 'index.html')), 'Landing page exists');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const width of [1440, 375]) {
      const page = await browser.newPage({ viewport: { width, height: width === 375 ? 812 : 900 } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
      await page.getByRole('button', { name: 'Pause promotion' }).click();
      assert.equal(await page.locator('.promo').getAttribute('data-paused'), 'true');
      await page.getByRole('button', { name: 'Resume promotion' }).click();
      assert.equal(await page.locator('.promo').getAttribute('data-paused'), 'false');
      await page.getByRole('button', { name: 'Plan your first visit' }).click();
      await page.getByLabel('What brings you in?').selectOption('Everyday care');
      await page.getByLabel('Preferred day').selectOption('Friday');
      await page.getByRole('button', { name: 'Preview request' }).click();
      assert.match(await page.locator('#request-summary').textContent(), /Everyday care.*Friday/);
      assert.equal(await page.getByText('Nothing has been sent. No appointment is booked.').isVisible(), true);
      await page.getByRole('button', { name: 'Edit details' }).click();
      assert.equal(await page.getByLabel('Preferred day').inputValue(), 'Friday');
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('dialog').evaluate(el => el.open), false);
      assert.equal(await page.getByRole('button', { name: 'Plan your first visit' }).evaluate(el => el === document.activeElement), true);
      await page.locator('#care details').first().locator('summary').click();
      assert.equal(await page.locator('#care details').first().getAttribute('open'), '');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `No overflow at ${width}px`);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.locator('.promo-track').evaluate(el => getComputedStyle(el).animationName), 'none');
      assert.deepEqual(errors, []);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.evaluate(() => scrollTo(0, 0));
      fs.mkdirSync(path.join(__dirname, 'test-results'), { recursive: true });
      await page.screenshot({ path: path.join(__dirname, 'test-results', `preview-${width}.png`), fullPage: true });
      await page.screenshot({ path: path.join(__dirname, 'test-results', `viewport-${width}.png`) });
      console.log(`PASS ${width}px: banner, booking, focus, disclosure, overflow, reduced motion, no JS errors`);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

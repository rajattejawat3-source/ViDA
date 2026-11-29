// Renders public/og.png, the 1200 x 630 social-sharing image, from scripts/og-image.html with Playwright.
// Playwright is not a dependency of the app: run this where it is installed (node scripts/og-image.js), then commit
// public/og.png. scripts/build-site.js copies the committed image into the site.
const path = require('node:path');

let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
  console.error('Playwright is not installed here. Install it, or run this script where it is available.');
  process.exit(1);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`file://${path.join(__dirname, 'og-image.html')}`);
  const out = path.join(__dirname, '..', 'public', 'og.png');
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await browser.close();
  console.log('wrote', path.relative(process.cwd(), out));
})();

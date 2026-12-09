const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT_DIR = 'C:\\Users\\user\\.gemini\\antigravity-ide\\brain\\af248221-c009-4aa6-9b49-21390871c057';
const BASE_URL = 'http://localhost:3005';

const VIEWPORTS = [
  { name: '1440x900',  width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1280x800',  width: 1280, height: 800 },
  { name: '390x844',   width: 390,  height: 844  },
];

async function shot(page, name, clip) {
  const fp = path.join(OUT_DIR, `${name}.png`);
  await page.screenshot({ path: fp, fullPage: false, clip });
  console.log(`Saved: ${name}.png`);
}

(async () => {
  const errors = [];
  const browser = await chromium.launch({
    args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
  });

  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await ctx.newPage();
    page.on('console', msg => { if (msg.type() === 'error') errors.push(`[${vp.name}] ${msg.text()}`); });
    page.on('pageerror', err => { errors.push(`[${vp.name} pageerror] ${err.toString()}`); });

    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });

    // Check for wrapped text in header
    const wrappedItems = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('header nav a, header button, header a'));
      return links.filter(el => el.clientHeight > 50 && el.offsetHeight > el.scrollHeight).map(el => el.textContent?.trim());
    });
    if (wrappedItems.length > 0) {
      errors.push(`[${vp.name}] Wrapped items in header: ${wrappedItems.join(', ')}`);
    }

    await shot(page, `ss_${vp.name}_load`);
    await page.waitForTimeout(1000);
    await shot(page, `ss_${vp.name}_1s`);
    await page.waitForTimeout(2500);
    await shot(page, `ss_${vp.name}_intro_done`);

    await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await shot(page, `ss_${vp.name}_scroll600`);

    // Header transparent
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(300);
    await shot(page, `ss_header_${vp.name}_transparent`, { x: 0, y: 0, width: vp.width, height: 90 });

    // Header scrolled
    await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await shot(page, `ss_header_${vp.name}_scrolled`, { x: 0, y: 0, width: vp.width, height: 75 });

    await ctx.close();
  }

  await browser.close();
  const errFile = path.join(OUT_DIR, 'console_errors.txt');
  if (errors.length) {
    fs.writeFileSync(errFile, errors.join('\n'));
    console.log('ERRORS:\n' + errors.join('\n'));
  } else {
    fs.writeFileSync(errFile, 'No console errors.');
    console.log('No console errors detected.');
  }
})();

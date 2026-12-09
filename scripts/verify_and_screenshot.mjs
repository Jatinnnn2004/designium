import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3001';
const ROUTES = [
  { name: 'home', path: '/' },
  { name: 'design', path: '/design' },
  { name: 'real-estate', path: '/real-estate' },
  { name: 'consultancy', path: '/consultancy' },
  { name: 'about', path: '/about' },
  { name: 'contact', path: '/contact' }
];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true }
];

const ARTIFACT_DIR = 'C:/Users/user/.gemini/antigravity-ide/brain/80227cdc-8251-4a7a-b9d2-e95d2c02797e/screenshots';
const PUBLIC_DIR = path.join(process.cwd(), 'public', 'screenshots');

[ARTIFACT_DIR, PUBLIC_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

async function run() {
  console.log('Starting Playwright Verification and Screenshot Capture on ' + BASE_URL);
  const browser = await chromium.launch();
  const results = [];

  for (const vp of VIEWPORTS) {
    console.log(`\n--- TESTING VIEWPORT: ${vp.name.toUpperCase()} (${vp.width}x${vp.height}) ---`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.isMobile || false,
      hasTouch: vp.hasTouch || false
    });
    const page = await context.newPage();

    for (const route of ROUTES) {
      const url = `${BASE_URL}${route.path}`;
      console.log(`\nNavigating to ${url}...`);

      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(1000); // Allow fonts and styles to settle

      // Measure document dimensions
      const dimensions = await page.evaluate(() => {
        return {
          viewportHeight: window.innerHeight,
          documentHeight: document.documentElement.scrollHeight,
          bodyHeight: document.body.scrollHeight,
          scrollYStart: window.scrollY
        };
      });

      console.log(`  Initial scroll state: documentHeight=${dimensions.documentHeight}px, viewportHeight=${dimensions.viewportHeight}px`);

      if (dimensions.documentHeight <= dimensions.viewportHeight) {
        console.error(`  ERROR: Document height (${dimensions.documentHeight}px) is NOT greater than viewport height (${dimensions.viewportHeight}px)!`);
      }

      // 1. Screenshot Top & Header at Scroll 0
      const topFilename = `${route.name}-${vp.name}-top.png`;
      await page.screenshot({ path: path.join(PUBLIC_DIR, topFilename) });
      await page.screenshot({ path: path.join(ARTIFACT_DIR, topFilename) });

      // Explicit Header state at Scroll 0
      const headerStateScroll0 = await page.evaluate(() => {
        const header = document.querySelector('header');
        return {
          className: header ? header.className : '',
          isScrim: header ? header.classList.contains('header-hero-scrim') : false,
          isScrolled: header ? header.classList.contains('header-scrolled') : false,
        };
      });
      console.log(`  Header at scroll 0: scrim=${headerStateScroll0.isScrim}, scrolled=${headerStateScroll0.isScrolled}`);

      // Capture close-up of Header at Scroll 0
      const headerElem = await page.$('header');
      if (headerElem) {
        const headerTopFilename = `${route.name}-${vp.name}-header-scroll0.png`;
        await headerElem.screenshot({ path: path.join(PUBLIC_DIR, headerTopFilename) });
        await headerElem.screenshot({ path: path.join(ARTIFACT_DIR, headerTopFilename) });
      }

      // 1b. Scroll 120px to test Header transition
      await page.evaluate(() => window.scrollTo(0, 120));
      await page.waitForTimeout(400);

      const headerStateScrolled = await page.evaluate(() => {
        const header = document.querySelector('header');
        return {
          scrollY: window.scrollY,
          className: header ? header.className : '',
          isScrim: header ? header.classList.contains('header-hero-scrim') : false,
          isScrolled: header ? header.classList.contains('header-scrolled') : false,
        };
      });
      console.log(`  Header after 120px scroll: scrollY=${headerStateScrolled.scrollY}, scrim=${headerStateScrolled.isScrim}, scrolled=${headerStateScrolled.isScrolled}`);

      if (headerElem) {
        const headerScrolledFilename = `${route.name}-${vp.name}-header-scrolled.png`;
        await headerElem.screenshot({ path: path.join(PUBLIC_DIR, headerScrolledFilename) });
        await headerElem.screenshot({ path: path.join(ARTIFACT_DIR, headerScrolledFilename) });
      }

      // 2. Scroll to Middle
      await page.evaluate(() => {
        window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) / 2);
      });
      await page.waitForTimeout(600);

      const midScrollY = await page.evaluate(() => window.scrollY);
      console.log(`  Scrolled to middle: scrollY = ${midScrollY}px`);

      const midFilename = `${route.name}-${vp.name}-mid.png`;
      await page.screenshot({ path: path.join(PUBLIC_DIR, midFilename) });
      await page.screenshot({ path: path.join(ARTIFACT_DIR, midFilename) });

      // 3. Scroll to Bottom
      await page.evaluate(() => {
        window.scrollTo(0, document.documentElement.scrollHeight);
      });
      await page.waitForTimeout(800);

      const bottomScrollY = await page.evaluate(() => window.scrollY);
      console.log(`  Scrolled to bottom: scrollY = ${bottomScrollY}px`);

      // Verify footer is reachable and in view
      const footerVisible = await page.evaluate(() => {
        const footer = document.querySelector('footer');
        if (!footer) return false;
        const rect = footer.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      });

      console.log(`  Footer reachable & in viewport: ${footerVisible ? 'YES' : 'NO'}`);

      // Screenshot Bottom (Footer area)
      const bottomFilename = `${route.name}-${vp.name}-bottom.png`;
      await page.screenshot({ path: path.join(PUBLIC_DIR, bottomFilename) });
      await page.screenshot({ path: path.join(ARTIFACT_DIR, bottomFilename) });

      // Full Page Screenshot
      const fullFilename = `${route.name}-${vp.name}-full.png`;
      await page.screenshot({ path: path.join(PUBLIC_DIR, fullFilename), fullPage: true });
      await page.screenshot({ path: path.join(ARTIFACT_DIR, fullFilename), fullPage: true });

      results.push({
        route: route.path,
        name: route.name,
        viewport: vp.name,
        width: vp.width,
        height: vp.height,
        documentHeight: dimensions.documentHeight,
        viewportHeight: dimensions.viewportHeight,
        footerReachable: footerVisible,
        canScroll: dimensions.documentHeight > dimensions.viewportHeight && bottomScrollY > 0,
        screenshots: {
          top: topFilename,
          mid: midFilename,
          bottom: bottomFilename,
          full: fullFilename
        }
      });
    }

    await context.close();
  }

  await browser.close();

  // Save report
  fs.writeFileSync(
    path.join(ARTIFACT_DIR, 'playwright_report.json'),
    JSON.stringify(results, null, 2)
  );

  console.log('\n=== PLAYWRIGHT VERIFICATION SUMMARY ===');
  console.table(
    results.map((r) => ({
      Route: r.route,
      Device: r.viewport,
      DocHeight: `${r.documentHeight}px`,
      CanScroll: r.canScroll ? 'YES' : 'NO',
      FooterVisible: r.footerReachable ? 'YES' : 'NO'
    }))
  );
}

run().catch((err) => {
  console.error('Playwright verification error:', err);
  process.exit(1);
});

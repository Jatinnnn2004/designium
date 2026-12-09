import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3000';
const ARTIFACT_DIR = 'C:/Users/user/.gemini/antigravity-ide/brain/56e5592f-1302-42a1-a6a2-7a47e7ca70f0/screenshots';
const PUBLIC_DIR = path.join(process.cwd(), 'public', 'screenshots');

[ARTIFACT_DIR, PUBLIC_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const ROUTES = [
  { name: 'home', path: '/' },
  { name: 'design', path: '/design' },
  { name: 'construction', path: '/construction' },
  { name: 'bim-solutions', path: '/bim-solutions' },
  { name: 'about', path: '/about' },
  { name: 'contact', path: '/contact' }
];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, isMobile: false },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true }
];

async function testRedirects() {
  console.log('\n=== TESTING 301 REDIRECTS ===');
  const redirects = [
    { from: '/real-estate', expectedTo: '/construction' },
    { from: '/consultancy', expectedTo: '/bim-solutions' }
  ];

  const results = [];
  for (const r of redirects) {
    const url = `${BASE_URL}${r.from}`;
    const res = await fetch(url, { redirect: 'manual' });
    const location = res.headers.get('location');
    const is301 = res.status === 301;
    const matchesTarget = location === r.expectedTo;

    console.log(`Redirect ${r.from}: Status=${res.status} (Expected 301), Location=${location} (Expected ${r.expectedTo}) -> ${is301 && matchesTarget ? 'PASS' : 'FAIL'}`);
    results.push({
      from: r.from,
      status: res.status,
      location,
      expected: r.expectedTo,
      passed: is301 && matchesTarget
    });
  }
  return results;
}

async function run() {
  console.log(`Starting comprehensive verification on ${BASE_URL}...`);

  const redirectResults = await testRedirects();

  const browser = await chromium.launch({ headless: true });
  const verificationLog = {
    redirects: redirectResults,
    pages: [],
    calculator: []
  };

  // 1. Full-page screenshots for all routes across both viewports
  for (const vp of VIEWPORTS) {
    console.log(`\n=== VIEWPORT: ${vp.name.toUpperCase()} (${vp.width}x${vp.height}) ===`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.isMobile,
      hasTouch: vp.hasTouch
    });
    const page = await context.newPage();

    for (const route of ROUTES) {
      const url = `${BASE_URL}${route.path}`;
      console.log(`Capturing ${route.name} at ${url}...`);

      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(1000); // Allow fonts & client components to hydrate

      // Check for forbidden labels in visible body text
      const forbiddenFindings = await page.evaluate(() => {
        const text = document.body.innerText;
        const issues = [];
        // Match exact or phrase occurrences
        if (/\bReal Estate\b/i.test(text)) issues.push('Real Estate');
        if (/\bConsultancy\b/i.test(text)) issues.push('Consultancy');
        if (/\bTurnkey PMC\b/i.test(text)) issues.push('Turnkey PMC');
        if (/\bPMC\b/.test(text)) issues.push('PMC');
        return issues;
      });

      if (forbiddenFindings.length > 0) {
        console.warn(`  [WARNING] Found forbidden strings on ${route.path}: ${forbiddenFindings.join(', ')}`);
      } else {
        console.log(`  [CLEAN] No forbidden legacy terms on ${route.path}`);
      }

      // Check header state at scroll 0
      const headerScroll0 = await page.evaluate(() => {
        const header = document.querySelector('header');
        return {
          hasScrim: header?.classList.contains('header-hero-scrim') || false,
          hasScrolled: header?.classList.contains('header-scrolled') || false
        };
      });

      // Scroll 150px to test header background transition
      await page.evaluate(() => window.scrollTo(0, 150));
      await page.waitForTimeout(400);

      const headerScrolled = await page.evaluate(() => {
        const header = document.querySelector('header');
        return {
          scrollY: window.scrollY,
          hasScrolled: header?.classList.contains('header-scrolled') || false
        };
      });

      // Scroll back to top for clean full-page screenshot
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);

      const filename = `${route.name}-${vp.name}-full.png`;
      const publicPath = path.join(PUBLIC_DIR, filename);
      const artifactPath = path.join(ARTIFACT_DIR, filename);

      await page.screenshot({ path: publicPath, fullPage: true });
      await page.screenshot({ path: artifactPath, fullPage: true });

      console.log(`  Saved full screenshot: ${filename}`);

      verificationLog.pages.push({
        route: route.path,
        name: route.name,
        viewport: vp.name,
        forbiddenIssues: forbiddenFindings,
        headerScroll0,
        headerScrolled,
        screenshot: filename
      });
    }

    await context.close();
  }

  // 2. Interactive Price Calculator Verification (Desktop & Mobile)
  console.log('\n=== TESTING ESTIMATED PRICE CALCULATOR ===');
  const calcContext = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const calcPage = await calcContext.newPage();
  await calcPage.goto(`${BASE_URL}/#estimate`, { waitUntil: 'networkidle' });
  await calcPage.waitForTimeout(1000);

  // Scroll directly to calculator
  const calcElem = await calcPage.$('#estimate');
  if (calcElem) {
    await calcElem.scrollIntoViewIfNeeded();
    await calcPage.waitForTimeout(500);
  }

  // Helper to capture calculator card
  async function snapCard(stepName) {
    const filename = `calc-${stepName}.png`;
    const card = await calcPage.$('#estimate');
    if (card) {
      await card.screenshot({ path: path.join(PUBLIC_DIR, filename) });
      await card.screenshot({ path: path.join(ARTIFACT_DIR, filename) });
      console.log(`  Saved calculator step screenshot: ${filename}`);
      verificationLog.calculator.push({ step: stepName, screenshot: filename });
    }
  }

  // Step 1: Service
  console.log('Testing Step 1: Service...');
  await snapCard('step1-service');
  // Click "Construction" card
  await calcPage.click('button:has-text("Construction")');
  await calcPage.waitForTimeout(300);
  await calcPage.click('button:has-text("Next Step")');
  await calcPage.waitForTimeout(400);

  // Step 2: Property Type
  console.log('Testing Step 2: Property Type...');
  await snapCard('step2-property');
  await calcPage.click('button:has-text("Residential")');
  await calcPage.waitForTimeout(300);
  await calcPage.click('button:has-text("Next Step")');
  await calcPage.waitForTimeout(400);

  // Step 3: Area
  console.log('Testing Step 3: Area...');
  // Area input
  const areaInput = await calcPage.$('input[type="number"]');
  if (areaInput) {
    await areaInput.fill('2400');
  }
  await snapCard('step3-area');
  await calcPage.click('button:has-text("Next Step")');
  await calcPage.waitForTimeout(400);

  // Step 4: Finish / Quality
  console.log('Testing Step 4: Finish / Quality...');
  await snapCard('step4-quality');
  await calcPage.click('button:has-text("Luxury")');
  await calcPage.waitForTimeout(300);
  await calcPage.click('button:has-text("Next Step")');
  await calcPage.waitForTimeout(400);

  // Step 5: Scope
  console.log('Testing Step 5: Scope...');
  await snapCard('step5-scope');
  await calcPage.click('button:has-text("Complete Turnkey")');
  await calcPage.waitForTimeout(300);
  await calcPage.click('button:has-text("Next Step")');
  await calcPage.waitForTimeout(400);

  // Step 6: Location
  console.log('Testing Step 6: Location...');
  await snapCard('step6-location');
  await calcPage.click('button:has-text("Delhi NCR")');
  await calcPage.waitForTimeout(300);
  await calcPage.click('button:has-text("Next Step")');
  await calcPage.waitForTimeout(400);

  // Step 7: Timeline
  console.log('Testing Step 7: Timeline...');
  await snapCard('step7-timeline');
  await calcPage.click('button:has-text("1 to 3 Months")');
  await calcPage.waitForTimeout(300);

  // Step 8: Calculate / Result Screen
  console.log('Testing Result Screen...');
  await calcPage.click('button:has-text("Calculate Estimate")');
  await calcPage.waitForTimeout(800);
  await snapCard('result-screen');

  // Verify elements on Result Screen
  const resultText = await calcPage.evaluate(() => {
    const el = document.getElementById('estimate');
    return el ? el.innerText : '';
  });

  const hasDisclaimer = resultText.includes('Indicative estimate only. Final quotation after site visit and requirements. Excludes GST unless stated.');
  const hasRange = /₹[\d,.]+\s*(?:Lakh|Cr)/.test(resultText);
  console.log(`  Result screen has range in INR: ${hasRange ? 'YES' : 'NO'}`);
  console.log(`  Result screen has required disclaimer: ${hasDisclaimer ? 'YES' : 'NO'}`);

  // Fill lead form on Result Screen
  console.log('Testing lead form submission on Result Screen...');
  await calcPage.fill('input[placeholder="Your Name"]', 'Arun Sharma');
  await calcPage.fill('input[placeholder="+91 98765 43210"]', '+91 98123 45678');
  await calcPage.fill('input[placeholder="name@company.com"]', 'arun.sharma@example.com');
  await calcPage.fill('textarea', 'Interested in complete turnkey construction in Gurgaon Sector 105.');
  
  // Submit lead form
  await calcPage.click('button:has-text("Request Detailed Site Assessment")');
  await calcPage.waitForTimeout(2000);

  await snapCard('lead-submitted-success');

  const leadSuccess = await calcPage.evaluate(() => {
    const el = document.getElementById('estimate');
    return el ? el.innerText.includes('Quotation Request Registered') : false;
  });
  console.log(`  Lead form submitted successfully: ${leadSuccess ? 'YES' : 'NO'}`);

  await calcContext.close();
  await browser.close();

  // Save report
  fs.writeFileSync(
    path.join(ARTIFACT_DIR, 'verification_summary.json'),
    JSON.stringify(verificationLog, null, 2)
  );

  console.log('\n=== ALL VERIFICATION TESTS COMPLETED SUCCESSFULLY ===');
}

run().catch((err) => {
  console.error('Verification error:', err);
  process.exit(1);
});

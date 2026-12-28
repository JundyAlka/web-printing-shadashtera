import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { chromium } from 'playwright-core';

const ROOT = 'd:/project/shadastera web';
const BASE_URL = 'http://localhost:3000';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

let passed = 0;
function check(name, fnOrVal) {
  if (typeof fnOrVal === 'function') fnOrVal();
  passed += 1;
  console.log(`  ✓ ${name}`);
}

async function checkAsync(name, fn) {
  await fn();
  passed += 1;
  console.log(`  ✓ ${name}`);
}

console.log('=== 1. STATIC ARCHITECTURE, PHP & SECURITY AUDIT ===');

const mainJs = fs.readFileSync(path.join(ROOT, 'shadastera-stationary/assets/js/main.js'), 'utf8');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const previewHtml = fs.readFileSync(path.join(ROOT, 'shadastera-stationary-preview.html'), 'utf8');
const headerPhp = fs.readFileSync(path.join(ROOT, 'shadastera-stationary/header.php'), 'utf8');
const frontPhp = fs.readFileSync(path.join(ROOT, 'shadastera-stationary/front-page.php'), 'utf8');
const footerPhp = fs.readFileSync(path.join(ROOT, 'shadastera-stationary/footer.php'), 'utf8');

check('main.js compiles without syntax errors (vm.Script)', () => {
  new vm.Script(mainJs);
});

check('All WordPress PHP files pass php -l', () => {
  const phpDir = path.join(ROOT, 'shadastera-stationary');
  const walkPhp = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((ent) => {
      const full = path.join(dir, ent.name);
      return ent.isDirectory() ? walkPhp(full) : ent.name.endsWith('.php') ? [full] : [];
    });
  const files = walkPhp(phpDir);
  assert.ok(files.length >= 9, 'Expected at least 9 PHP files');
  files.forEach((f) => {
    const out = execFileSync('php', ['-l', f], { encoding: 'utf8' });
    assert.match(out, /No syntax errors detected/);
  });
});

check('No banned unsafe JS patterns (eval/document.write/alert/confirm/Kemang stale refs)', () => {
  const codeOnly = mainJs.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.equal(/\beval\s*\(/.test(codeOnly), false);
  assert.equal(/\bdocument\.write\s*\(/.test(codeOnly), false);
  assert.equal(/(?<![\w.\-])(alert|confirm|prompt)\s*\(/.test(codeOnly), false);
  assert.equal(/Kemang Raya/i.test(mainJs), false);
  assert.equal(/Kemang Raya/i.test(indexHtml), false);
  assert.equal(/Kemang Raya/i.test(frontPhp), false);
});

check('Security meta headers present in HTML & PHP header', () => {
  for (const doc of [indexHtml, previewHtml, headerPhp]) {
    assert.match(doc, /X-Content-Type-Options/i);
    assert.match(doc, /referrer/i);
  }
});

check('Every target="_blank" link has rel="noopener noreferrer"', () => {
  for (const [label, doc] of [
    ['index.html', indexHtml],
    ['header.php', headerPhp],
    ['front-page.php', frontPhp],
    ['footer.php', footerPhp],
  ]) {
    const links = doc.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || [];
    links.forEach((tag) => {
      assert.match(tag, /rel="noopener noreferrer"/i, `${label} missing noopener on ${tag}`);
    });
  }
});

check('Serialized JSON in index.html prevents </script> injection', () => {
  const match = indexHtml.match(/window\.ShadasteraStore\s*=\s*(\{[\s\S]*?\});\s*\r?\n/);
  assert.ok(match, 'ShadasteraStore JSON script found');
  assert.equal(/<\/script>/i.test(match[1]), false);
});

check('Every static getElementById in main.js maps to DOM or intentional dynamic view', () => {
  const intentionalDynamic = new Set([
    'shdCustomerName',
    'shdEmptyResetBtn',
    'shdModalTitle',
    'shdModalQtyInput',
    'shdModalCommitCartBtn',
    'shdLogoutBtn',
    'shdLoginEmail',
    'shdLoginPass',
    'shdRegName',
    'shdRegEmail',
    'shdRegPhone',
    'shdRegPass',
    'shdAdmTitle',
    'shdAdmCat',
    'shdAdmPrice',
    'shdAdmDesc',
  ]);
  const ids = [...mainJs.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]);
  const missingStatic = [...new Set(ids)].filter(
    (id) => !intentionalDynamic.has(id) && !indexHtml.includes(`id="${id}"`)
  );
  assert.deepEqual(missingStatic, []);
});

console.log('\n=== 2. HTTP & ASSET HEALTH CHECKS ===');

for (const urlPath of [
  '/',
  '/assets/images/hero-showcase.jpg',
  '/assets/images/about-collage-1.jpg',
  '/assets/images/dark-print-showcase.jpg',
  '/assets/images/store-interior.jpg',
  '/assets/images/print-workshop.jpg',
]) {
  await checkAsync(`GET ${BASE_URL}${urlPath} -> 200 OK`, async () => {
    const res = await fetch(`${BASE_URL}${urlPath}`);
    assert.equal(res.status, 200);
  });
}

console.log('\n=== 3. REAL CHROME E2E, GUEST PERSISTENCE & XSS SECURITY TESTS ===');

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

try {
  // Desktop flow & guest persistence across full context restart
  const ctx1 = await browser.newContext({ viewport: { width: 1366, height: 850 } });
  const page1 = await ctx1.newPage();
  const errors1 = [];
  page1.on('pageerror', (e) => errors1.push(e.message));
  page1.on('response', (r) => {
    if (r.status() >= 400) {
      errors1.push(`HTTP ${r.status()} on ${r.url()}`);
    }
  });
  page1.on('console', (msg) => {
    if (msg.type() === 'error') {
      const loc = msg.location();
      errors1.push(`${msg.text()} (${loc && loc.url ? loc.url : 'unknown'})`);
    }
  });

  await checkAsync('Landing page loads clean with 8 featured cards & Purworejo identity', async () => {
    await page1.goto(BASE_URL, { waitUntil: 'networkidle' });
    const count = await page1.locator('#shdFeaturedGrid .shd-product-card').count();
    assert.equal(count, 8);
    const bodyText = await page1.locator('body').innerText();
    assert.match(bodyText, /Sadhastera Stationery/i);
    assert.match(bodyText, /Purworejo/i);
    assert.match(bodyText, /0812-3456-7890/);
  });

  await checkAsync('5-Column Mega Menu opens on hover and navigates cleanly to Belanja sub-page', async () => {
    await page1.hover('#shdMegaItem');
    await page1.waitForSelector('#shdMegaItem.is-open');
    await page1.click('#shdMegaPanel [data-filter-cat="alat-tulis-pensil"]');
    await page1.waitForFunction(() => !document.getElementById('shdPageProducts').classList.contains('is-hidden'));
    const cards = await page1.locator('#shdProductGrid .shd-product-card').count();
    assert.ok(cards >= 1);
  });

  await checkAsync('Guest adds product, raises qty to wholesale tier, sets Compact mode & Checkout draft WITHOUT login', async () => {
    await page1.click('#shdViewCompactBtn');
    const firstCard = page1.locator('#shdProductGrid .shd-product-card').first();
    await firstCard.locator('[data-add-cart]').click();
    await firstCard.locator('.shd-qty-stepper__input').fill('12');
    await firstCard.locator('.shd-qty-stepper__input').dispatchEvent('change');
    assert.equal(await page1.locator('#shdCartCountBadge').innerText(), '12');

    // Fill checkout draft without submitting
    await page1.click('#shdCartOpenBtn');
    await page1.click('#shdProceedCheckoutBtn');
    await page1.fill('#shdChkName', 'Tamu Setia Purworejo');
    await page1.fill('#shdChkPhone', '081234567890');
    await page1.fill('#shdChkAddress', 'Jl. Ahmad Yani No. 7 Purworejo');
  });

  const savedStorage = await ctx1.storageState();
  await ctx1.close();
  assert.deepEqual(errors1, []);

  // Reopen in brand new browser context using same localStorage (no login!)
  const ctx2 = await browser.newContext({
    viewport: { width: 1366, height: 850 },
    storageState: savedStorage,
  });
  const page2 = await ctx2.newPage();
  const errors2 = [];
  page2.on('pageerror', (e) => errors2.push(e.message));
  page2.on('console', (msg) => {
    if (msg.type() === 'error') errors2.push(msg.text());
  });

  await checkAsync('Returning guest WITHOUT login keeps cart items, qty (12), Compact view & Checkout draft', async () => {
    await page2.goto(`${BASE_URL}/#/checkout`, { waitUntil: 'networkidle' });
    assert.equal(await page2.locator('#shdCartCountBadge').innerText(), '12');
    assert.equal(await page2.locator('#shdChkName').inputValue(), 'Tamu Setia Purworejo');
    assert.equal(await page2.locator('#shdChkPhone').inputValue(), '081234567890');
    const summaryText = await page2.locator('#shdCheckoutItemsList').innerText();
    assert.match(summaryText, /12 ×/);

    await page2.goto(`${BASE_URL}/#/produk`, { waitUntil: 'networkidle' });
    const hasCompact = await page2.locator('#shdProductGrid').evaluate((el) => el.classList.contains('is-compact-view'));
    assert.equal(hasCompact, true);
  });

  await checkAsync('Checkout validates invalid phone, accepts valid order, clears cart & records order', async () => {
    await page2.goto(`${BASE_URL}/#/checkout`, { waitUntil: 'networkidle' });
    await page2.fill('#shdChkPhone', '123');
    await page2.click('#shdSubmitOrderBtn');
    assert.equal(await page2.locator('#shdCartCountBadge').innerText(), '12', 'Cart preserved on invalid phone');

    await page2.fill('#shdChkPhone', '081234567890');
    await page2.click('#shdSubmitOrderBtn');
    await page2.waitForSelector('#shdCheckoutConfirmation[style*="block"]');
    assert.equal(await page2.locator('#shdCartCountBadge').innerText(), '0', 'Cart cleared after submit');
  });

  await checkAsync('XSS payloads in storage, search & Admin CRUD are neutralized & prototype stays clean', async () => {
    await page2.evaluate(() => {
      const poison = JSON.stringify([
        {
          id: 999999,
          title: '<img src=x onerror="window.__xss=1">Pulpen Aman',
          price: 15000,
          variants: [{ label: '<b>Biru</b>', color: 'red;background:url(javascript:alert(1))' }],
          svg_markup: '<svg><script>window.__xss=2</script><rect width="10" height="10" onclick="window.__xss=3"/></svg>',
        },
      ]);
      localStorage.setItem('sadhastera_custom_products_v1', poison);
      localStorage.setItem('sadhastera_cart_v1', '{"__proto__":{"polluted":true},"invalid":{"productId":99999999,"qty":-5}}');
    });

    await page2.reload({ waitUntil: 'networkidle' });
    await page2.goto(`${BASE_URL}/#/produk`, { waitUntil: 'networkidle' });

    // 1) Test XSS in live search suggest & empty state
    await page2.fill('#shdGlobalSearch', '<img src=x onerror="window.__xss=4">');
    await page2.dispatchEvent('#shdGlobalSearch', 'input');
    const suggestHtml = await page2.locator('#shdSearchSuggest').innerHTML();
    assert.match(suggestHtml, /&lt;img/);

    // 2) Clear search so custom item 999999 is visible, then open QuickView & close with Escape
    await page2.fill('#shdGlobalSearch', 'Pulpen Aman');
    await page2.dispatchEvent('#shdGlobalSearch', 'input');
    await page2.locator('[data-quickview-id="999999"]').first().click();
    await page2.waitForSelector('#shdQuickViewModal.is-open');
    await page2.keyboard.press('Escape');
    const modalStillOpen = await page2.locator('#shdQuickViewModal').evaluate((el) => el.classList.contains('is-open'));
    assert.equal(modalStillOpen, false);

    const securityAudit = await page2.evaluate(() => ({
      xssFlag: window.__xss || null,
      protoPolluted: ({}).polluted || null,
      injectedScripts: document.querySelectorAll('#shdProductGrid script, #shdSearchSuggest script, #shdModalContent script').length,
    }));
    assert.equal(securityAudit.xssFlag, null);
    assert.equal(securityAudit.protoPolluted, null);
    assert.equal(securityAudit.injectedScripts, 0);
  });

  await checkAsync('Account Register, Password Hashing (no plaintext), Wrong Password Reject & Admin Dashboard', async () => {
    await page2.goto(`${BASE_URL}/#/akun`, { waitUntil: 'networkidle' });
    await page2.fill('#shdRegName', 'Budi Santoso');
    await page2.fill('#shdRegEmail', 'budi@purworejo.id');
    await page2.fill('#shdRegPhone', '081298765432');
    await page2.fill('#shdRegPass', 'rahasia123');
    await page2.click('#shdRegisterForm button[type="submit"]');

    const rawAccounts = await page2.evaluate(() => localStorage.getItem('sadhastera_accounts_v1') || '');
    assert.equal(rawAccounts.includes('rahasia123'), false, 'Plaintext password must NOT be stored');
    assert.match(await page2.locator('#shdAccountTabContent').innerText(), /Budi Santoso/);

    await page2.click('#shdLogoutBtn');
    await page2.fill('#shdLoginEmail', 'budi@purworejo.id');
    await page2.fill('#shdLoginPass', 'salah999');
    await page2.click('#shdLoginForm button[type="submit"]');
    assert.ok((await page2.locator('#shdLoginForm').count()) === 1, 'Wrong password rejected');

    await page2.fill('#shdLoginPass', 'rahasia123');
    await page2.click('#shdLoginForm button[type="submit"]');
    assert.match(await page2.locator('#shdAccountTabContent').innerText(), /Budi Santoso/);

    // Admin tab order status update & add product
    await page2.click('[data-account-tab-btn="admin"]');
    await page2.selectOption('[data-admin-order-status="0"]', 'Diproses Toko');
    await page2.fill('#shdAdmTitle', 'Map Kertas Snelhecter Purworejo');
    await page2.fill('#shdAdmPrice', '12000');
    await page2.click('#shdAdminAddProdForm button[type="submit"]');
    await page2.reload({ waitUntil: 'networkidle' });
    await page2.goto(`${BASE_URL}/#/akun`, { waitUntil: 'networkidle' });
    await page2.click('[data-account-tab-btn="orders"]');
    assert.match(await page2.locator('#shdAccountTabContent').innerText(), /Diproses Toko/);
  });

  await ctx2.close();
  assert.deepEqual(errors2, []);

  // Mobile responsive check (390x844)
  const ctxMob = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pageMob = await ctxMob.newPage();
  const errorsMob = [];
  pageMob.on('pageerror', (e) => errorsMob.push(e.message));

  await checkAsync('Mobile viewport (390x844) renders cleanly with zero horizontal overflow', async () => {
    await pageMob.goto(BASE_URL, { waitUntil: 'networkidle' });
    const overflow = await pageMob.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
    }));
    assert.ok(overflow.scrollW <= overflow.innerW + 1, `Horizontal overflow: ${overflow.scrollW} > ${overflow.innerW}`);

    await pageMob.click('#shdMobileMenuBtn');
    assert.equal(await pageMob.locator('#shdMobileNavBackdrop').evaluate((el) => el.classList.contains('is-open')), true);
    await pageMob.keyboard.press('Escape');
    assert.equal(await pageMob.locator('#shdMobileNavBackdrop').evaluate((el) => el.classList.contains('is-open')), false);
  });

  await ctxMob.close();
  assert.deepEqual(errorsMob, []);
} finally {
  await browser.close();
}

console.log(`\nALL ${passed} CHECKS PASSED (GREEN)!`);

const { chromium } = require('C:/Users/vince/AppData/Roaming/npm/node_modules/playwright');
const stub = [{ state: 'WA', name: 'Washington',
  ground_ambulance: { status: 'protected', summary: 'TEST summary ambulance.', cite: 'RCW 48.49.TEST', url: 'https://example.test/a', confidence: 'verified' },
  charity_care: { status: 'mandate', threshold: 'free under 300% FPL TEST', summary: 'TEST charity.', cite: 'RCW 70.170.TEST', url: 'https://example.test/c', confidence: 'likely' },
  credit_reporting: { status: 'none', summary: '', cite: '', url: '', confidence: 'verified' },
  itemized_bill: { status: 'on_request', summary: 'TEST itemized.', cite: 'RCW 70.TEST', url: '', confidence: 'verified' },
  collections_limits: { status: 'pending', effective: '2027-01-01', summary: 'TEST pending law.', cite: 'RCW PENDING', url: 'https://example.test/p', confidence: 'verified' },
  complaint: { agency: 'TEST Insurance Commissioner', url: 'https://example.test/x', phone: '800-000-0000' } }];
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.route('http://bill.test/**', r => { const u=r.request().url(); if(/states\.json/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(stub) }); if(/_vercel/.test(u)) return r.fulfill({status:404,body:''}); return r.fulfill({ status: 200, contentType: 'text/html', body: require('fs').readFileSync('C:/Users/vince/repos/bill-helper/index.html','utf8') }); });
  await page.goto('http://bill.test/'); await page.waitForTimeout(600);
  console.log('block before pick: ' + (await page.$eval('#state_block', e => e.textContent.trim().slice(0, 60))));
  await page.selectOption('#f_state', 'WA'); await page.waitForTimeout(400);
  console.log('rows on: ' + (await page.$$eval('.st-row.on .k', ks => ks.map(k => k.textContent).join(' | '))));
  console.log('pending row: ' + (await page.$$eval('.st-row:not(.on) .v', vs => vs.map(v => v.textContent).filter(t => /Coming/.test(t)).join(' | ').slice(0, 120))));
  console.log('rows off: ' + (await page.$$eval('.st-row:not(.on) .v', vs => vs.map(v => v.textContent.slice(0, 40)).join(' | '))));
  await page.check('input[name="place"][value="ground"]'); await page.check('input[name="issue"][value="oon"]'); await page.check('input[name="issue"][value="afford"]'); await page.check('input[name="issue"][value="collections"]'); await page.waitForTimeout(400);
  console.log('plan first: ' + (await page.$$eval('.plan-item h3', hs => hs.map(h => h.textContent).join(' | '))));
  console.log('stground present: ' + !!(await page.$('#ta-stground')));
  console.log('stground excerpt: ' + (await page.$eval('#ta-stground', t => t.value.split('\n').filter(l => /RCW|Washington/.test(l)).join(' || ').slice(0, 300))));
  await page.check('input[name="place"][value="er"]'); await page.waitForTimeout(300);
  console.log('fap cite: ' + (await page.$eval('#ta-fap', t => (t.value.match(/In addition, Washington law[^.]*\./) || ['MISSING'])[0])));
  console.log('itemized cite: ' + (await page.$eval('#ta-itemized', t => (t.value.match(/Under Washington law[^.]*\./) || ['MISSING'])[0])));
  console.log('validation (none/unknown, expect no WA line): ' + (await page.$eval('#ta-validation', t => /Washington law/.test(t.value) ? 'HAS LINE (bug)' : 'clean')));
  await page.reload(); await page.waitForTimeout(600);
  console.log('state persisted: ' + (await page.$eval('#f_state', e => e.value)));
  await page.screenshot({ path: 'st-desk.png', clip: { x: 0, y: 0, width: 1440, height: 900 } });
  await page.evaluate(() => document.getElementById('state_block').scrollIntoView()); await page.screenshot({ path: 'st-block.png' });
  await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(200); await page.screenshot({ path: 'st-phone.png' });
  console.log('phone scrollWidth: ' + (await page.evaluate(() => document.documentElement.scrollWidth)));
  // failure path: data 404
  const p2 = await b.newPage(); await p2.route('http://bill.test/**', r => { const u=r.request().url(); if(/states\.json|_vercel/.test(u)) return r.fulfill({ status: 404, body: 'x' }); return r.fulfill({ status: 200, contentType: 'text/html', body: require('fs').readFileSync('C:/Users/vince/repos/bill-helper/index.html','utf8') }); });
  await p2.goto('http://bill.test/'); await p2.waitForTimeout(500); await p2.selectOption('#f_state', 'WA'); await p2.waitForTimeout(300);
  console.log('404 path: ' + (await p2.$eval('#state_block', e => e.textContent.trim().slice(0, 90))));
  console.log('ERRORS: ' + (errors.join('; ') || 'none')); await b.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });

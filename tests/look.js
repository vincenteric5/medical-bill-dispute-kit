const { chromium } = require('C:/Users/vince/AppData/Roaming/npm/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const errors = [];
  const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto('file:///C:/Users/vince/repos/bill-helper/index.html');
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'desk-top.png', fullPage: false });
  // fill test inputs
  const fill = async (id, val) => { await page.fill('#' + id, val); };
  await fill('f_name', 'Maria Ortega'); await fill('f_phone', '555-0142'); await fill('f_addr', '12 Elm St, Dayton, OH 45402');
  await fill('f_acct', 'A-88213'); await fill('f_provider', 'Miami Valley Hospital'); await fill('f_provaddr', 'PO Box 1, Dayton, OH 45401');
  await fill('f_dos', 'March 3, 2026'); await fill('f_billdate', '2026-11-20'); await fill('f_amount', '4812'); await fill('f_firstbill', '2026-04-10');
  await fill('f_insurer', 'Anthem'); await fill('f_claim', 'CLM-1'); await fill('f_insaddr', 'PO Box 2, Mason, OH'); await fill('f_denydate', '2026-11-01');
  // select all issues, insured, ER
  for (const v of ['oon','denied','afford','collections']) await page.check(`input[name="issue"][value="${v}"]`);
  await page.waitForTimeout(300);
  await fill('f_collector', 'ABC Recovery'); await fill('f_colladdr', 'PO Box 3, Columbus, OH'); await fill('f_colldate', '2026-12-01');
  await fill('f_household', '3'); await fill('f_income', '41000'); await fill('f_monthly', '75');
  await page.waitForTimeout(300);
  const letters = await page.$$eval('.letter textarea', ts => ts.map(t => ({ id: t.id, len: t.value.length, brackets: (t.value.match(/\[[^\]]+\]/g) || []).slice(0,6), hasUndefined: /undefined|NaN|\$NaN/.test(t.value) })));
  const plan = await page.$$eval('.plan-item', ps => ps.map(p => p.querySelector('.pill').textContent + ' | ' + p.querySelector('h3').textContent + ' | ' + (p.querySelector('.deadline')||{}).textContent));
  console.log('PLAN (insured, ER, all issues):'); plan.forEach(p => console.log('  ' + p));
  console.log('LETTERS:'); letters.forEach(l => console.log('  ' + JSON.stringify(l)));
  // self-pay + gfe path
  await page.check('input[name="coverage"][value="selfpay"]'); await page.check('input[name="issue"][value="gfe"]');
  await page.waitForTimeout(200); await fill('f_gfe', '2100'); await fill('f_gfedate', '2026-02-20'); await page.waitForTimeout(200);
  const l2 = await page.$$eval('.letter textarea', ts => ts.map(t => t.id + ':' + t.value.length + ':' + (/undefined|NaN/.test(t.value) ? 'BAD' : 'ok')));
  const p2 = await page.$$eval('.plan-item', ps => ps.map(p => p.querySelector('.pill').textContent + ' | ' + p.querySelector('h3').textContent));
  console.log('SELF-PAY PLAN:'); p2.forEach(p => console.log('  ' + p)); console.log('SELF-PAY LETTERS: ' + l2.join(', '));
  const gfe = await page.$eval('#ta-gfe', t => t.value.split('\n').slice(10, 14).join(' | '));
  console.log('GFE excerpt: ' + gfe);
  // reload persistence
  await page.reload(); await page.waitForTimeout(500);
  const persisted = await page.$eval('#f_name', e => e.value);
  console.log('persisted name after reload: ' + persisted);
  // dispute line editor
  await page.check('input[name="coverage"][value="insured"]');
  await page.fill('#lines_body tr input[data-f="desc"]', 'CT scan with contrast'); await page.fill('#lines_body tr input[data-f="amount"]', '1250');
  await page.waitForTimeout(200);
  console.log('dispute excerpt: ' + await page.$eval('#ta-dispute', t => (t.value.match(/1\. .*\n   Reason: .*/) || [''])[0]));
  await page.screenshot({ path: 'desk-plan.png', clip: { x: 0, y: 0, width: 1440, height: 900 } });
  await page.evaluate(() => document.getElementById('plan').scrollIntoView());
  await page.screenshot({ path: 'desk-plan2.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(200);
  await page.screenshot({ path: 'phone-top.png' });
  await page.evaluate(() => document.getElementById('plan').scrollIntoView()); await page.waitForTimeout(200);
  await page.screenshot({ path: 'phone-plan.png' });
  const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log('phone scrollWidth: ' + scrollW + ' (390 expected)');
  await page.emulateMedia({ colorScheme: 'dark' }); await page.waitForTimeout(200);
  await page.screenshot({ path: 'phone-dark.png' });
  console.log('ERRORS: ' + (errors.length ? errors.join('\n') : 'none'));
  await b.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });

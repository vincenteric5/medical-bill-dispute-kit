const { chromium } = require('C:/Users/vince/AppData/Roaming/npm/node_modules/playwright');
const fs = require('fs'); const html = fs.readFileSync('C:/Users/vince/repos/bill-helper/index.html', 'utf8'); const data = fs.readFileSync('C:/Users/vince/repos/bill-helper/data/states.json', 'utf8');
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.route('http://bill.test/**', r => { const u = r.request().url(); if (/states\.json/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: data }); if (/_vercel/.test(u)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ status: 200, contentType: 'text/html', body: html }); });
  await page.goto('http://bill.test/'); await page.waitForTimeout(700);
  for (const st of ['CA', 'WA', 'DC', 'AK', 'TX', 'NY']) {
    await page.selectOption('#f_state', st); await page.waitForTimeout(250);
    const on = await page.$$eval('.st-row.on .k', ks => ks.map(k => k.textContent).join(', '));
    const soon = await page.$$eval('.st-row .soon', ss => ss.length);
    const links = await page.$$eval('#state_block a', as => as.length);
    console.log(st + ': on=[' + on + '] pending=' + soon + ' links=' + links);
  }
  await page.selectOption('#f_state', 'CA'); await page.check('input[name="issue"][value="afford"]'); await page.waitForTimeout(300);
  console.log('CA fap line: ' + (await page.$eval('#ta-fap', t => (t.value.match(/In addition, California law[^\n]*/) || ['MISSING'])[0].slice(0, 220))));
  await page.check('input[name="place"][value="ground"]'); await page.check('input[name="issue"][value="oon"]'); await page.waitForTimeout(300);
  console.log('CA stground: ' + (await page.$eval('#ta-stground', t => t.value.split('\n').find(l => /California law/.test(l)).slice(0, 220))));
  await page.selectOption('#f_state', 'GA'); await page.waitForTimeout(300);
  console.log('GA (pending ambulance) stground present: ' + !!(await page.$('#ta-stground')) + ' | plan has federal gap callout: ' + (await page.$$eval('.callout', cs => cs.some(c => /gap in the federal law/.test(c.textContent)))));
  await page.selectOption('#f_state', 'CA'); await page.evaluate(() => document.getElementById('state_block').scrollIntoView()); await page.waitForTimeout(200);
  await page.screenshot({ path: 'real-ca-desk.png' });
  await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(200); await page.screenshot({ path: 'real-ca-phone.png' });
  console.log('phone scrollWidth: ' + (await page.evaluate(() => document.documentElement.scrollWidth)));
  console.log('ERRORS: ' + (errors.join('; ') || 'none')); await b.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });

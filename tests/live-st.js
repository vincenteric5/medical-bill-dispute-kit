const { chromium } = require('C:/Users/vince/AppData/Roaming/npm/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('https://medical-bill-dispute-kit.vercel.app/'); await page.waitForTimeout(2500);
  await page.selectOption('#f_state', 'FL'); await page.waitForTimeout(500);
  console.log('FL live on: ' + (await page.$$eval('.st-row.on .k', ks => ks.map(k => k.textContent).join(', '))));
  console.log('FL first source: ' + (await page.$eval('#state_block a', a => a.href)));
  console.log('ERRORS: ' + (errors.join('; ') || 'none')); await b.close();
})().catch(function (e) { console.error(e); process.exit(1); });

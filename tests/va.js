const { chromium } = require('C:/Users/vince/AppData/Roaming/npm/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' }); await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  const hits = [];
  await page.route('**/_vercel/insights/**', r => { if (/\/view|\/event/.test(r.request().url())) { r.fulfill({ status: 204, body: '' }); } else { r.continue(); } });
  page.on('request', r => { if (/_vercel\/insights/.test(r.url())) hits.push(r.method() + ' ' + r.url().replace(/^https:\/\/[^/]+/, '') + (r.postData() ? ' ' + r.postData().slice(0, 160) : '')); });
  await page.goto('https://medical-bill-dispute-kit.vercel.app/'); await page.waitForTimeout(2500);
  await page.click('button[data-copy="itemized"]'); await page.waitForTimeout(2500);
  console.log(hits.join('\n') || 'NO insights requests'); await b.close();
})().catch(function (e) { console.error(e); process.exit(1); });

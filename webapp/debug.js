const { chromium } = require('playwright');
(async ()=>{
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width:360, height:800 } });
  await page.goto('http://127.0.0.1:5050/index_broken.html');
  await page.waitForSelector('.title');
  const titleBox = await page.$eval('.title', el => el.getBoundingClientRect());
  const btnBox = await page.$eval('.action-btn', el => el.getBoundingClientRect());
  const topbarClass = await page.$eval('.topbar', el => el.className);
  console.log('topbar classList:', topbarClass);
  console.log('title', titleBox);
  console.log('button', btnBox);
  await page.screenshot({ path: 'screenshots/debug_fixed.png' });
  await browser.close();
})();
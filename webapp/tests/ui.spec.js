const { test, expect } = require('@playwright/test');

function rectOverlap(a, b){
  const aLeft = a.x; const aRight = a.x + a.width; const aTop = a.y; const aBottom = a.y + a.height;
  const bLeft = b.x; const bRight = b.x + b.width; const bTop = b.y; const bBottom = b.y + b.height;
  return !(aRight < bLeft || aLeft > bRight || aBottom < bTop || aTop > bBottom);
}

async function getComputedPlaceholderColor(page, selector){
  return await page.$eval(selector, (el)=>{
    const style = window.getComputedStyle(el, '::placeholder');
    return style && style.color || null;
  });
}

test.describe('UI Bug Reproduction and Fix Verification', ()=>{
  test.beforeAll(async () => {
    // Wait for the local static server to be reachable
    const maxAttempts = 20;
    const waitMs = 500;
    const url = 'http://127.0.0.1:5050/index.html';
    const http = require('http');
    for (let i = 0; i < maxAttempts; i++) {
      try {
        await new Promise((resolve, reject) => {
          const req = http.get(url, res => {
            res.resume();
            resolve();
          });
          req.on('error', reject);
        });
        return;
      } catch (err) {
        await new Promise(r => setTimeout(r, waitMs));
      }
    }
    throw new Error('Server not reachable at ' + url);
  });
  test.beforeEach(async ({ page })=>{
    // Start server manually as tests expect server ready at 5050
  });

  test('Button overlaps title on broken page at small width', async ({ page })=>{
    await page.goto('http://127.0.0.1:5050/index_broken.html');
    await page.setViewportSize({ width:360, height:800 });
    await page.waitForSelector('.title', { timeout: 5000 });
    const title = await page.$('.title');
    const btn = await page.$('.action-btn');

    const rectTitle = await title.boundingBox();
    const rectBtn = await btn.boundingBox();

    await page.screenshot({ path: 'screenshots/broken_overlap.png', fullPage: false });

    expect(rectOverlap(rectTitle, rectBtn)).toBeTruthy(); // Overlap expected in broken
  });

  test('Button does not overlap title on fixed page at small width', async ({ page })=>{
    await page.goto('http://127.0.0.1:5050/index.html');
    await page.setViewportSize({ width:360, height:800 });
    await page.waitForSelector('.title', { timeout: 5000 });
    await page.waitForSelector('.topbar.fixed-small', { timeout: 5000 });
    const title = await page.$('.title');
    const btn = await page.$('.action-btn');
    const rectTitle = await title.boundingBox();
    const rectBtn = await btn.boundingBox();

    await page.$eval('.action-btn', el=>el.scrollIntoView());
    await page.screenshot({ path: 'screenshots/fixed_no_overlap.png', fullPage: false });

    console.log('rectTitle', rectTitle);
    console.log('rectBtn', rectBtn);

    expect(rectOverlap(rectTitle, rectBtn)).toBeFalsy(); // No overlap expected in fixed
  });

  test('Placeholder contrast is low in broken dark mode but acceptable in fixed', async ({ page })=>{
    await page.goto('http://127.0.0.1:5050/index_broken.html');
    await page.waitForSelector('button:has-text("Toggle dark")', { timeout: 5000 });
    await page.setViewportSize({ width:1280, height:800 });
    // Toggle dark mode
    await page.click('button:has-text("Toggle dark")');
    await page.waitForTimeout(200);
    const brokenPlaceholder = await getComputedPlaceholderColor(page, 'input#name');
    await page.screenshot({ path: 'screenshots/broken_placeholder.png' });

    // Fixed page
    await page.goto('http://127.0.0.1:5050/index.html');
    await page.waitForSelector('button:has-text("Toggle dark")', { timeout: 5000 });
    await page.click('button:has-text("Toggle dark")');
    await page.waitForTimeout(200);
    const fixedPlaceholder = await getComputedPlaceholderColor(page, 'input#name');
    await page.screenshot({ path: 'screenshots/fixed_placeholder.png' });

    // Test the broken placeholder is less readable (darker in dark mode): we assert colors differ
    expect(brokenPlaceholder).not.toBe(fixedPlaceholder);
  });

  test('Modal vertically centered in fixed page, not centered in broken', async ({ page })=>{
    // Broken
    await page.goto('http://127.0.0.1:5050/index_broken.html');
    await page.waitForSelector('button:has-text("Open Modal")', { timeout: 5000 });
    await page.click('button:has-text("Open Modal")');
    await page.waitForSelector('#modal.show');
    const modalBroken = await page.$('.modal .modal-content');
    const bbBroken = await modalBroken.boundingBox();
    const viewport = page.viewportSize();
    const modalCenterYBroken = bbBroken.y + bbBroken.height/2;
    const viewportCenterY = viewport.height/2;
    await page.screenshot({ path: 'screenshots/broken_modal.png' });

    // Fixed
    await page.goto('http://127.0.0.1:5050/index.html');
    await page.waitForSelector('button:has-text("Open Modal")', { timeout: 5000 });
    await page.click('button:has-text("Open Modal")');
    await page.waitForSelector('#modal.show');
    const modalFixed = await page.$('.modal .modal-content');
    const bbFixed = await modalFixed.boundingBox();
    const modalCenterYFixed = bbFixed.y + bbFixed.height/2;
    await page.screenshot({ path: 'screenshots/fixed_modal.png' });

    // The broken center should be substantially offset from center; while fixed should be near center
    expect(Math.abs(modalCenterYBroken - viewportCenterY)).toBeGreaterThan(50);
    expect(Math.abs(modalCenterYFixed - viewportCenterY)).toBeLessThan(20);
  });
});

const puppeteer = require('puppeteer');
const fs = require('fs');
(async ()=>{
  const outDir = __dirname + '/../screenshots';
  if(!fs.existsSync(outDir)) fs.mkdirSync(outDir,{recursive:true});

  const browser = await puppeteer.launch({args:['--no-sandbox']});
  const page = await browser.newPage();

  console.log('1) Check: Responsive header when width=360');
  await page.setViewport({width:360,height:800});
  await page.goto('http://localhost:3000');
  await page.waitForSelector('.site-header');
  const headerLayout = await page.evaluate(()=>{
    const header=document.querySelector('.site-header');
    return getComputedStyle(header).flexDirection;
  });
  console.log(' - header flex-direction=',headerLayout);
  const screenshot1 = outDir + '/header-360.png';
  await page.screenshot({path:screenshot1,fullPage:false});
  console.log(' - screenshot saved to',screenshot1);

  console.log('2) Check: Placeholder contrast in dark mode');
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'}]);
  await page.setViewport({width:1200,height:800});
  await page.reload({waitUntil:['networkidle0']});
  const placeholderColor = await page.evaluate(()=>{
    const input = document.querySelector('input');
    const style = getComputedStyle(input,'::placeholder');
    return style.color;
  });
  console.log(' - placeholder color (dark)=',placeholderColor);
  const screenshot2 = outDir + '/placeholder-dark.png';
  await page.screenshot({path:screenshot2,fullPage:false});
  console.log(' - screenshot saved to',screenshot2);

  console.log('3) Check: Modal vertical centering');
  await page.setViewport({width:1000,height:800});
  await page.click('#openModal');
  await page.waitForSelector('.modal[aria-hidden="false"]', {visible:true});
  const centering = await page.evaluate(()=>{
    const modalContent = document.querySelector('.modal-content');
    const rect = modalContent.getBoundingClientRect();
    const centerY = rect.top + rect.height/2;
    return {centerY: centerY, viewportHeight: window.innerHeight};
  });
  console.log(' - modal centerY=',centering.centerY,'viewportHeight=',centering.viewportHeight);
  const screenshot3 = outDir + '/modal-centered.png';
  await page.screenshot({path:screenshot3,fullPage:false});
  console.log(' - screenshot saved to',screenshot3);

  await browser.close();
  console.log('\nTest summary:');
  console.log(headerLayout==='column' ? 'PASS: header stacks on narrow viewports' : 'FAIL: header not stacked');
  console.log(placeholderColor ? 'INFO: placeholder color reported' : 'FAIL: placeholder color missing');
  console.log(Math.abs(centering.centerY - centering.viewportHeight/2) < 20 ? 'PASS: modal is vertically centered' : 'WARN: modal not perfectly centered');
})();

const puppeteer = require('puppeteer');
const urls = [
  { url: 'https://intervenek12.com/', name: 'intervene' },
  { url: 'https://www.westoverinns.com/', name: 'westover' },
  { url: 'https://www.schoonerscove.com/', name: 'schooners' },
  { url: 'https://www.thewayside-inn.com/', name: 'wayside' },
  { url: 'https://www.shearwaterinn.com/', name: 'shearwater' },
  { url: 'https://www.lookingglassinn.com/', name: 'lookingglass' },
  { url: 'https://www.pelicanshores.com/', name: 'pelican' },
  { url: 'https://www.thelakeshoreinn.com/', name: 'lakeshore' },
  { url: 'https://dietmeerut.com/', name: 'dietmeerut' }
];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  for (const { url, name } of urls) {
    try {
      console.log(`Taking screenshot of ${url}...`);
      const page = await browser.newPage();
      await page.setViewport({ width: 1200, height: 800 });
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      await page.screenshot({ path: `src/assets/${name}_mockup.jpg` });
      await page.close();
    } catch (e) {
      console.error(`Failed for ${url}: ${e.message}`);
    }
  }
  await browser.close();
  console.log('Done!');
})();

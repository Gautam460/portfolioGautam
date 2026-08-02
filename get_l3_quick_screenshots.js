import puppeteer from 'puppeteer';

const urls = [
  { url: 'https://www.l3harris.com/', name: 'l3harris' },
  { url: 'https://www.quickreviewer.com/', name: 'quickreviewer' }
];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  for (const { url, name } of urls) {
    try {
      console.log(`Screenshotting ${name}...`);
      const page = await browser.newPage();
      await page.setViewport({ width: 1200, height: 800 });
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      await page.screenshot({ path: `src/assets/${name}_screenshot.jpg` });
      console.log(`Success: ${name}`);
      await page.close();
    } catch (e) {
      console.error(`Failed ${name}: ${e.message}`);
    }
  }
  await browser.close();
})();

const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({
      executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });
    await page.goto('http://localhost:3000/todos', { waitUntil: 'networkidle0' });
    const title = await page.title();
    console.log('SUCCESS: Page title is:', title);
    await browser.close();
  } catch (err) {
    console.error('ERROR:', err);
    process.exit(1);
  }
})();

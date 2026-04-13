import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://localhost:3000');
await page.waitForLoadState('networkidle');
await page.screenshot({ path: './screenshot.png', fullPage: true });
console.log('Screenshot saved to ./screenshot.png');
await browser.close();

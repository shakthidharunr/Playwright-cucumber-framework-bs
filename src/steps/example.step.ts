import { Given } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, Page } from 'playwright';

let browser: Browser;
let context: BrowserContext;
let page: Page;

Given('I launch the application',{ timeout: 30000 },  async function () {
  browser = await chromium.launch();
  context = await browser.newContext();
  page = await context.newPage();

  await page.goto('https://example.com');

  await page.close();
  await context.close();
  await browser.close();
});

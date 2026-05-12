import { Before, After } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';

let browser;

Before(async function() {
  browser = await chromium.launch({ headless: false });
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function() {
  if (this.page) {
    await this.page.close();
  }
  if (this.context) {
    await this.context.close();
  }
  if (browser) {
    await browser.close();
  }
});

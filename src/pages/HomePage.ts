import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
  }

  async verifyHeading(expectedText: string) {
    await this.heading.waitFor();
    const text = await this.heading.textContent();
    return text?.trim() === expectedText;
  }
}

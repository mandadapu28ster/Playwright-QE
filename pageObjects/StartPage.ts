import { Page } from '@playwright/test';

export class StartPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('');
    // The cookie banner can overlay the page; dismiss it if it appears.
    const reject = this.page.getByRole('button', { name: 'Reject additional cookies' });
    if (await reject.isVisible()) await reject.click();
  }

  async start() {
    await this.page.getByRole('button', { name: 'Start now' }).click();
  }
}

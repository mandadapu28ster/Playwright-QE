import { test as base, expect } from '@playwright/test';
import { StartPage } from '../pageObjects/StartPage';
import { HolidayEntitlementPage } from '../pageObjects/HolidayEntitlementPage';

type Fixtures = {
  startPage: StartPage;
  /** Wizard page, already past the Start page. */
  wizard: HolidayEntitlementPage;
};

export const test = base.extend<Fixtures>({
  startPage: async ({ page }, use) => {
    await use(new StartPage(page));
  },
  wizard: async ({ page, startPage }, use) => {
    await startPage.open();
    await startPage.start();
    await use(new HolidayEntitlementPage(page));
  },
});

export { expect };

import { expect, Locator, Page } from '@playwright/test';

export type Basis = 'days worked per week' | 'hours worked per week' | 'annualised hours' | 'compressed hours' | 'shifts';
export type LeaveYear =
  | 'for a full leave year'
  | 'for someone starting part way through a leave year'
  | 'for someone leaving part way through a leave year'
  | 'for someone starting and leaving part way through a leave year';

export interface DateParts {
  day: string;
  month: string;
  year: string;
}

/** The whole GOV.UK holiday entitlement "smart answer" wizard. */
export class HolidayEntitlementPage {
  private readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  private async chooseRadio(label: string) {
    await this.page.getByRole('radio', { name: label, exact: true }).check();
    await this.continueButton.click();
  }

  async answerIrregularHours(irregular: boolean) {
    await this.chooseRadio(irregular ? 'Yes' : 'No');
  }

  async selectBasis(basis: Basis) {
    await this.chooseRadio(basis);
  }

  async selectLeaveYear(option: LeaveYear) {
    await this.chooseRadio(option);
  }

  async enterDaysPerWeek(days: string) {
    await this.page.getByLabel('Number of days worked per week?').fill(days);
    await this.continueButton.click();
  }

  async enterDate({ day, month, year }: DateParts) {
    await this.page.getByLabel('Day').fill(day);
    await this.page.getByLabel('Month').fill(month);
    await this.page.getByLabel('Year').fill(year);
    await this.continueButton.click();
  }

  async expectEntitlement(text: string) {
    await expect(this.page.locator('.summary')).toContainText(text);
  }

  async expectError(text: string | RegExp) {
    await expect(this.page.locator('.gem-c-error-summary')).toContainText(text);
  }
}

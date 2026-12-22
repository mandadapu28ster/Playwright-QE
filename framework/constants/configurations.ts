// Trailing slash matters: relative paths in page.goto() resolve against it.
export const BASE_URL =
  process.env.BASE_URL ?? 'https://www.gov.uk/calculate-your-holiday-entitlement/';

// Root of GOV.UK, used by the API tests (e.g. /bank-holidays.json).
export const API_BASE_URL = process.env.API_BASE_URL ?? 'https://www.gov.uk/';

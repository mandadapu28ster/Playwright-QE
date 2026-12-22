// Trailing slash matters: relative paths in page.goto() resolve against it.
export const BASE_URL =
  process.env.BASE_URL ?? 'https://www.gov.uk/calculate-your-holiday-entitlement/';

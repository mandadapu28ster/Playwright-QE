# Playwright-QE

Playwright + TypeScript UI test framework for the GOV.UK
[Calculate your holiday entitlement](https://www.gov.uk/calculate-your-holiday-entitlement) tool.
Reports are produced with Allure.

## Running locally
1. Clone the repo and open a terminal in the `Playwright-QE` folder
2. `npm install`
3. `npx playwright install` (first time only, downloads the browsers)
4. `npm test`

Useful variations:

| Goal | Command |
|---|---|
| Watch the browser | `npm run test:headed` |
| One browser only | `npx playwright test --project=webkit` (also `chromium`, `firefox`) |
| Smoke tests only | `npx playwright test --grep @smoke` |
| Type check | `npm run typecheck` |
| Different target site | `BASE_URL=https://example.com/ npm test` |

By default tests run on chromium, firefox and webkit.

## Reports
After a run, `npm run report` serves the Allure report (`allure-results`) in your browser, with
step status, execution time and graphs. On failures, traces, screenshots and videos are kept in `test-results/`.

![Screenshot1.png](resources%2FScreenshot1.png)
![Screenshot2.png](resources%2FScreenshot2.png)

## Structure
- `framework/fixtures.ts` - custom Playwright fixtures (`startPage`, `wizard`); tests just request what they need
- `framework/constants/configurations.ts` - base URL (overridable with `BASE_URL`)
- `pageObjects/` - `StartPage` and `HolidayEntitlementPage` (the whole question wizard), using role/label locators
- `tests/` - data-driven specs
- `playwright.config.ts` - browsers, retries, traces and reporters

## CI
`.github/workflows/playwright.yml` runs the type check and the tests on every push to `main`, on pull requests,
on weekdays at 06:00 UTC (to catch changes to the live site) and on demand. It uploads the Allure report
(`allure-report`) as a build artifact, plus `test-results` when something fails. To view the report, download
the artifact and run `npx allure open allure-report`.

## Possible improvements
1. Cover the other calculation modes (hours worked, shifts, compressed hours, irregular hours)
2. Tag tests with unique IDs and integrate a test management tool such as TestRail
3. Add accessibility checks with `@axe-core/playwright`, and linting with `eslint-plugin-playwright`
4. Move the framework into the dev project (mono-repo) so Dev and QA maintain tests together in CI
5. Extend to email/communication validation with a third-party tool such as Mailosaur
6. Upgrade `allure-playwright` to v3

This framework is IDE agnostic and can be loaded in any IDE.

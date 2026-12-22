import { test, expect } from '@playwright/test';

// Public GOV.UK Bank Holidays API: https://www.gov.uk/bank-holidays.json (no key needed)
const DIVISIONS = ['england-and-wales', 'scotland', 'northern-ireland'] as const;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

interface BankHolidayEvent {
  title: string;
  date: string;
  notes: string;
  bunting: boolean;
}
interface Division {
  division: string;
  events: BankHolidayEvent[];
}
type AllDivisions = Record<string, Division>;

test.describe('GOV.UK Bank Holidays API', { tag: '@e2e' }, () => {
  test('returns JSON with all three UK divisions', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.get('bank-holidays.json');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const body: AllDivisions = await response.json();
    expect(Object.keys(body)).toEqual(expect.arrayContaining([...DIVISIONS]));
  });

  for (const division of DIVISIONS) {
    test(`${division}: events have a valid shape`, async ({ request }) => {
      const body: AllDivisions = await (await request.get('bank-holidays.json')).json();
      const { events } = body[division];

      expect(body[division].division).toBe(division);
      expect(events.length).toBeGreaterThan(0);
      for (const event of events) {
        expect(event.title).toBeTruthy();
        expect(event.date).toMatch(ISO_DATE);
        expect(typeof event.bunting).toBe('boolean');
        expect(typeof event.notes).toBe('string');
      }
    });

    test(`${division}: includes Christmas Day every year`, async ({ request }) => {
      const body: AllDivisions = await (await request.get('bank-holidays.json')).json();
      const christmasYears = body[division].events
        .filter((e) => e.title === 'Christmas Day')
        .map((e) => e.date.slice(0, 4));

      // Data runs several years either side of today; check a stable range.
      for (const year of ['2024', '2025', '2026']) {
        expect(christmasYears).toContain(year);
      }
    });
  }

  test('events are in chronological order', async ({ request }) => {
    const body: AllDivisions = await (await request.get('bank-holidays.json')).json();
    const dates = body['england-and-wales'].events.map((e) => e.date);
    expect(dates).toEqual([...dates].sort());
  });

  test('Northern Ireland has St Patrick\'s Day, England and Wales does not', async ({ request }) => {
    const body: AllDivisions = await (await request.get('bank-holidays.json')).json();
    const titles = (d: string) => body[d].events.map((e) => e.title);

    expect(titles('northern-ireland')).toContain('St Patrick’s Day');
    expect(titles('england-and-wales')).not.toContain('St Patrick’s Day');
  });

  test('per-division endpoint matches the combined feed', async ({ request }) => {
    const all: AllDivisions = await (await request.get('bank-holidays.json')).json();
    const response = await request.get('bank-holidays/scotland.json');

    expect(response.ok()).toBeTruthy();
    expect(await response.json()).toEqual(all['scotland']);
  });

  test('unknown path returns 404', async ({ request }) => {
    const response = await request.get('bank-holidays/atlantis.json');
    expect(response.status()).toBe(404);
  });
});

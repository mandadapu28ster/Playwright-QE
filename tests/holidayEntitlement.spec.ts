import { test } from '../framework/fixtures';

test.describe('Calculate holiday entitlement', { tag: '@e2e' }, () => {
  const daysPerWeekCases = [
    { days: '5', expected: '28 days holiday' },
    { days: '3', expected: '16.8 days holiday' },
    { days: '6', expected: '28 days holiday' }, // statutory cap
  ];

  for (const { days, expected } of daysPerWeekCases) {
    // Only the 5-days case is the UI smoke test
    const tag = days === '5' ? ['@smoke'] : [];
    test(`full leave year, ${days} days a week gives ${expected}`, { tag }, async ({ wizard }) => {
      await wizard.answerIrregularHours(false);
      await wizard.selectBasis('days worked per week');
      await wizard.selectLeaveYear('for a full leave year');
      await wizard.enterDaysPerWeek(days);
      await wizard.expectEntitlement(expected);
    });
  }

  test('rejects more than 7 days a week', async ({ wizard }) => {
    await wizard.answerIrregularHours(false);
    await wizard.selectBasis('days worked per week');
    await wizard.selectLeaveYear('for a full leave year');
    await wizard.enterDaysPerWeek('8');
    await wizard.expectError('There are only 7 days in a week');
  });

  test('annualised hours: leave year start after employment start shows an error', async ({ wizard }) => {
    await wizard.answerIrregularHours(false);
    await wizard.selectBasis('annualised hours');
    await wizard.selectLeaveYear('for someone starting part way through a leave year');
    await wizard.enterDate({ day: '02', month: '08', year: '2008' }); // employment start
    await wizard.enterDate({ day: '02', month: '08', year: '2010' }); // leave year start
    await wizard.expectError('Your leave year start date must be earlier than your employment start date');
  });
});

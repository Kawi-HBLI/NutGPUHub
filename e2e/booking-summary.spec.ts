import { expect, test, type Page } from '@playwright/test';
import { bangkokTomorrow, createFixture, signIn } from './fixtures.js';

let fixture: Awaited<ReturnType<typeof createFixture>>;

test.beforeAll(async () => { fixture = await createFixture(); });
test.afterAll(async () => { await fixture.cleanup(); });

/** The number shown under one label in the Summary card. */
function count(page: Page, label: string) {
  return page.locator('.summary-counts > div')
    .filter({ has: page.getByRole('term').filter({ hasText: new RegExp(`^${label}$`) }) })
    .getByRole('definition');
}

// F-08 (#15), AC-51.
test('TC-E2E-08 an operator reads the summary and sees it change after a student books', async ({ browser }) => {
  const date = bangkokTomorrow();
  const code = fixture.machine.code;
  for (const hour of [12, 14]) {
    await fixture.database.slot.create({ data: { machineId: fixture.machine.id, startAt: new Date(`${date}T${hour}:00:00+07:00`) } });
  }

  // Operator picks the range and the machine, then reads the three labelled counts.
  const operator = await (await browser.newContext()).newPage();
  await signIn(operator, fixture.operator.username, fixture.password);
  const summary = operator.locator('[aria-labelledby="summary-heading"]');
  await summary.getByLabel('From').fill(date);
  await summary.getByLabel('To').fill(date);
  await summary.getByLabel('Machine').selectOption({ label: code });
  await summary.getByRole('button', { name: 'Show summary' }).click();
  await expect(summary.getByText(`${code}, ${date} to ${date}`)).toBeVisible();
  await expect(count(operator, 'Open slots')).toHaveText('2');
  await expect(count(operator, 'Booked')).toHaveText('0');
  await expect(count(operator, 'Bookable now')).toHaveText('2');

  // A student books one of the counted slots in another browser context.
  const student = await (await browser.newContext()).newPage();
  await signIn(student, fixture.studentA.username, fixture.password);
  await student.getByLabel('Booking date (Bangkok)').fill(date);
  await student.getByRole('button', { name: `Book ${code} at 12:00` }).click();
  await expect(student.getByRole('status')).toHaveText('Your booking is confirmed.');

  // Refreshing the summary shows one more booked and one fewer bookable; open is unchanged.
  await summary.getByRole('button', { name: 'Show summary' }).click();
  await expect(count(operator, 'Booked')).toHaveText('1');
  await expect(count(operator, 'Bookable now')).toHaveText('1');
  await expect(count(operator, 'Open slots')).toHaveText('2');
});

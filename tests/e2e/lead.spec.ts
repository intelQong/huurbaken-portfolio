import { expect, test } from '@playwright/test';
import { EN, NL, expectThanks, fillLead } from './helpers';

test('nl: owner submits the form and gets a reference', async ({ page }) => {
  await page.goto('/nl/verkopen');
  await fillLead(page, NL);
  await page.getByRole('button', { name: NL.submit }).click();
  await expectThanks(page, '/nl/bedankt');
});

test('en: owner submits the form and gets a reference', async ({ page }) => {
  await page.goto('/en/sell');
  await fillLead(page, EN);
  await page.getByRole('button', { name: EN.submit }).click();
  await expectThanks(page, '/en/thank-you');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the form still submits as one long form', async ({ page }) => {
    await page.goto('/nl/verkopen');
    await fillLead(page, NL, { js: false });
    await page.waitForTimeout(1600); // the no-JS anti-bot stamp rejects forms filled in under 1.5 s
    await page.getByRole('button', { name: NL.submit }).click();
    await expect(page).toHaveURL(/\/nl\/bedankt\/\?ref=HB-/);
  });
  test('validation errors come back in Dutch with property fields kept', async ({ page }) => {
    await page.goto('/nl/verkopen/?error=1&invalid=email,phone&postcode=3511%20AW&property_type=building');
    await expect(page.getByLabel(NL.postcode, { exact: true })).toHaveValue('3511 AW');
    await expect(page.getByLabel(NL.type, { exact: true })).toHaveValue('building');
    await expect(page.getByText('Vul een geldig e-mailadres in.')).toBeVisible();
  });
});

test('step 1 blocks an invalid postcode with a Dutch message', async ({ page }) => {
  await page.goto('/nl/verkopen');
  const form = page.locator('form[data-lead-form]');
  await form.getByLabel(NL.postcode, { exact: true }).fill('12');
  await form.getByRole('button', { name: NL.next }).click();
  await expect(form.getByText(/geldige Nederlandse postcode/)).toBeVisible();
  await expect(form.getByLabel(NL.name, { exact: true })).toBeHidden();
});

test('a server error keeps every value and re-enables the button', async ({ page }) => {
  await page.route('**/api/lead', (r) => r.fulfill({ status: 500, json: { ok: false, errors: { form: 'Server stuk' } } }));
  await page.goto('/nl/verkopen');
  await fillLead(page, NL);
  const submit = page.getByRole('button', { name: NL.submit });
  await submit.click();
  await expect(page.getByRole('alert')).toContainText('Server stuk');
  await expect(submit).toBeEnabled();
  await page.getByRole('button', { name: /Vorige/ }).click();
  await expect(page.getByLabel(NL.name, { exact: true })).toHaveValue('Test Eigenaar');
});

test('a 422 jumps back to the step with the error', async ({ page }) => {
  await page.route('**/api/lead', (r) => r.fulfill({ status: 422, json: { ok: false, errors: { postcode: 'Postcode klopt niet' } } }));
  await page.goto('/nl/verkopen');
  await fillLead(page, NL);
  await page.getByRole('button', { name: NL.submit }).click();
  await expect(page.getByText('Postcode klopt niet')).toBeVisible();
  await expect(page.getByLabel(NL.postcode, { exact: true })).toBeVisible();
});

test('language switch keeps the query string', async ({ page }) => {
  await page.goto('/nl/bedankt/?ref=HB-ABCDE');
  await page.locator('[data-lang-switch]:visible').first().click();
  await expect(page).toHaveURL(/\/en\/thank-you\/\?ref=HB-ABCDE$/);
});

test('mini-form on the home page prefills step 1', async ({ page }) => {
  await page.goto('/nl/');
  const mini = page.locator('form[data-mini-form]');
  await mini.getByLabel(NL.postcode, { exact: true }).fill('3511AW');
  await mini.getByLabel('Nr.', { exact: true }).fill('12');
  await mini.getByLabel(NL.type, { exact: true }).selectOption('apartment');
  await mini.getByRole('button').click();
  await expect(page).toHaveURL(/\/nl\/verkopen\/\?/);
  const form = page.locator('form[data-lead-form]');
  await expect(form.getByLabel(NL.postcode, { exact: true })).toHaveValue('3511AW');
  await expect(form.getByLabel(NL.type, { exact: true })).toHaveValue('apartment');
});

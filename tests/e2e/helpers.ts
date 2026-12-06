import { expect, type Page } from '@playwright/test';

export const NL = {
  next: 'Volgende', submit: 'Verstuur aanvraag',
  postcode: 'Postcode', house: 'Huisnummer', type: 'Type vastgoed', units: 'Aantal verhuureenheden',
  full: 'Geheel verhuurd', name: 'Naam', email: 'E-mailadres', phone: 'Telefoonnummer', owner: 'Eigenaar', morning: 'Ochtend',
  consent: /toestemming/i,
};
export const EN = {
  next: 'Next', submit: 'Send request',
  postcode: 'Postcode', house: 'House number', type: 'Property type', units: 'Number of rental units',
  full: 'Fully rented', name: 'Name', email: 'Email address', phone: 'Phone number', owner: 'Owner', morning: 'Morning',
  consent: /consent/i,
};

export async function fillLead(page: Page, L: typeof NL, opts: { js?: boolean } = { js: true }) {
  const form = page.locator('form[data-lead-form]');
  await form.getByLabel(L.postcode, { exact: true }).fill('3511 aw');
  await form.getByLabel(L.house, { exact: true }).fill('120');
  await form.getByLabel(L.type, { exact: true }).selectOption('building');
  await form.getByLabel(L.units, { exact: true }).fill('6');
  await form.getByLabel(L.full, { exact: true }).check();
  if (opts.js) await form.getByRole('button', { name: L.next }).click();
  await form.getByLabel(L.name, { exact: true }).fill('Test Eigenaar');
  await form.getByLabel(L.email, { exact: true }).fill('test@example.nl');
  await form.getByLabel(L.phone, { exact: true }).fill('+31 6 12345678');
  await form.getByLabel(L.owner, { exact: true }).check();
  await form.getByLabel(L.morning, { exact: true }).check();
  if (opts.js) await form.getByRole('button', { name: L.next }).click();
  await form.getByLabel(L.consent).check();
}

export async function expectThanks(page: Page, path: string) {
  await expect(page).toHaveURL(new RegExp(`${path}/\\?ref=HB-[2-9A-HJ-NP-Z]{5}$`), { timeout: 20_000 });
  const ref = new URL(page.url()).searchParams.get('ref')!;
  await expect(page.getByText(ref)).toBeVisible();
}

import { expect, test } from '@playwright/test';

test('picking a building with the keyboard sets the mini-form type', async ({ page }) => {
  await page.goto('/nl/');
  const bldg = page.locator('[data-iso-street] .bldg[data-type="building"]');
  await bldg.focus();
  await expect(page.locator('[data-iso-caption]')).toContainText('Appartementengebouw');
  await page.keyboard.press('Enter');
  await expect(page.locator('form[data-mini-form] select[name=property_type]')).toHaveValue('building');
  await expect(page.locator('form[data-mini-form] input[name=postcode]')).toBeFocused();
});

test('clicking a building in English sets the type too', async ({ page }) => {
  await page.goto('/en/');
  await page.locator('[data-iso-street] .bldg[data-type="apartment"]').click();
  await expect(page.locator('form[data-mini-form] select[name=property_type]')).toHaveValue('apartment');
});

test.describe('phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });
  test('headline and mini-form sit above the fold', async ({ page }) => {
    await page.goto('/nl/');
    await expect(page.locator('h1')).toBeVisible();
    const box = await page.locator('form[data-mini-form]').boundingBox();
    expect(box!.y).toBeLessThan(812);
  });
});

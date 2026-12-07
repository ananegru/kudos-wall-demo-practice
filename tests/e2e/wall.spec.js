import { test, expect } from '@playwright/test';

test('posting Kudos shows it on the Wall', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Kudos Wall' })).toBeVisible();

  await page.getByLabel('For').fill('Sam');
  await page.getByLabel('Message').fill('Thanks for fixing the printer!');
  await page.getByRole('button', { name: 'Post Kudos' }).click();

  await expect(page.getByRole('listitem').filter({ hasText: 'Kudos to Sam' })).toBeVisible();
});

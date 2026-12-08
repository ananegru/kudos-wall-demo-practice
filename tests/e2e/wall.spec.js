import { test, expect } from '@playwright/test';

test('posting Kudos with a Value shows its badge on the Wall', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Kudos Wall' })).toBeVisible();

  const values = await (await request.get('/api/values')).json();
  await expect(page.getByLabel('Value').locator('option')).toHaveText(['Choose a Value', ...values]);
  await page.getByLabel('For').fill('Sam');
  await page.getByLabel('Message').fill('Thanks for fixing the printer!');
  await page.getByLabel('Value').selectOption('Teamwork');
  await page.getByRole('button', { name: 'Post Kudos' }).click();

  const kudos = page.getByRole('listitem').filter({ hasText: 'Kudos to Sam' });
  await expect(kudos).toBeVisible();
  const badge = kudos.locator('.value-badge');
  await expect(badge).toHaveText('Teamwork');
  await expect(badge).toHaveCSS('background-color', 'rgb(224, 242, 254)');
});

test('older Kudos shows on the Wall without a Value badge', async ({ page }) => {
  await page.route('**/api/kudos', async (route) => {
    await route.fulfill({ json: [{ to: 'Sam', message: 'Thanks!' }] });
  });
  await page.goto('/');
  const kudos = page.getByRole('listitem').filter({ hasText: 'Kudos to Sam' });
  await expect(kudos).toBeVisible();
  await expect(kudos).toContainText('Thanks!');
  await expect(kudos.locator('.value-badge')).toHaveCount(0);
});
